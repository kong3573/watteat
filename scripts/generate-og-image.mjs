import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = pathToFileURL(path.join(root, "scripts", "og-card.html")).href;
const out = path.join(root, "public", "og-image.png");

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "google-chrome",
  "chrome",
].filter(Boolean);

const chrome = chromeCandidates.find((candidate) => {
  if (!candidate.includes("\\") && !candidate.includes("/")) return true;
  return fs.existsSync(candidate);
});

if (!chrome) {
  throw new Error("Chrome/Edge not found. Set CHROME_PATH.");
}

const args = [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1200,630",
  "--virtual-time-budget=3000",
  `--screenshot=${out}`,
  html,
];

const child = spawn(chrome, args, { stdio: "inherit" });
child.on("exit", (code) => {
  if (code !== 0) process.exit(code ?? 1);
  const buf = fs.readFileSync(out);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width !== 1200 || height !== 630) {
    throw new Error(`Unexpected OG size ${width}x${height}`);
  }
  console.log(`Wrote ${out} (${width}x${height}, ${buf.length} bytes)`);
});
