import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const OUT_DIR = path.resolve("out");
if (!fs.existsSync(path.join(OUT_DIR, "index.html"))) {
  console.error("Missing out/index.html — run `npm run build` first.");
  process.exit(1);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "wolvora-hostinger-"));
fs.cpSync(OUT_DIR, tmpDir, { recursive: true });

const run = (cmd) =>
  execSync(cmd, { cwd: tmpDir, stdio: "inherit" });

try {
  run("git init");
  run("git checkout -b hostinger");
  run("git add -A");
  run('git commit -m "deploy: static build for Hostinger public_html"');

  const githubUrl = "https://github.com/Akshat0811hub/wolvoramedia.git";
  const gitlabUrl = "https://gitlab.com/Akshat0811hub/wolvoramedia.git";

  console.log("\nPushing static `hostinger` branch to GitHub...");
  run(`git push -f "${githubUrl}" hostinger:hostinger`);

  console.log("\nAttempting to push static `hostinger` branch to GitLab...");
  try {
    execSync(`git push -f "${gitlabUrl}" hostinger:hostinger`, {
      cwd: tmpDir,
      stdio: "inherit",
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    });
    console.log("Pushed `hostinger` branch to GitLab successfully!");
  } catch {
    console.log(
      "Note: GitLab push requires interactive GitLab credentials on this machine (GitHub `hostinger` branch succeeded)."
    );
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
