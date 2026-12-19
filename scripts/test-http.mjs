import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath = path.join(OUT, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(OUT, urlPath, "index.html"))) {
    filePath = path.join(OUT, urlPath, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end("404");
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();

const pathsToTest = [
  "/",
  "/work",
  "/work/",
  "/work/peel-session/",
  "/work/split-time/",
  "/work/enquiry-desk/",
  "/about",
  "/about/",
  "/services",
  "/services/",
  "/services/barter-influencer-marketing/",
  "/services/macro-influencer-marketing/",
  "/services/regional-influencer-marketing/",
  "/services/website-development/",
  "/services/crm-development/",
  "/services/sales-purchase-tracking/",
  "/process/",
  "/journal/",
  "/contact/",
  "/privacy/",
];

let failed = 0;
for (const p of pathsToTest) {
  const r = await fetch(`http://127.0.0.1:${port}${p}`);
  const body = await r.text();
  if (r.status !== 200 || body.includes("This frame is missing")) {
    console.error(`FAIL ${p}: status=${r.status}`);
    failed++;
  } else {
    console.log(`OK   ${p} (${r.status})`);
  }
}

server.close();
if (failed > 0) process.exit(1);
console.log(`\nALL ${pathsToTest.length} ROUTES SERVED 200 OK!`);
