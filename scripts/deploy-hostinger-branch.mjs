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

const run = (cmd) => execSync(cmd, { cwd: tmpDir, stdio: "inherit" });

try {
  run("git init");
  run("git checkout -b hostinger");
  run("git add -A");
  run('git commit -m "deploy: static build for Hostinger public_html"');

  const githubUrl = "https://github.com/Akshat0811hub/wolvoramedia.git";
  const gitlabUrl = "https://gitlab.com/Akshat0811hub/wolvoramedia.git";

  console.log("\n1/2 Pushing static `hostinger` branch to GitLab (wolvoramedia.com)...");
  run(`git push -f "${gitlabUrl}" hostinger:hostinger`);

  console.log("\n2/2 Syncing static `hostinger` branch to GitHub...");
  run(`git push -f "${githubUrl}" hostinger:hostinger`);

  console.log("\nDone! Select branch `hostinger` in Hostinger and click Deploy.");
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
