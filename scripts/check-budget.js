import fs from "node:fs";
import path from "node:path";
const OUTPUT_DIR = ".lighthouseci";
const BUDGETS_PATH = "budgets.json";
function loadRepresentativeReport() {
  const manifest = JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, "manifest.json"), "utf8"));
  const run = manifest.find((entry) => entry.isRepresentativeRun) ?? manifest[0];
  if (!run) throw new Error("No Lighthouse run found in .lighthouseci/manifest.json");
  return JSON.parse(fs.readFileSync(run.jsonPath, "utf8"));
}
function kb(bytes) {
  return Math.round(bytes / 1024);
}
function main() {
  const budgets = JSON.parse(fs.readFileSync(BUDGETS_PATH, "utf8"))[0];
  const report = loadRepresentativeReport();
  const items = report.audits["resource-summary"].details.items;
  const byType = Object.fromEntries(items.map((item) => [item.resourceType, item.transferSize]));
  const rows = [];
  const violations = [];
  for (const { resourceType, budget } of budgets.resourceSizes ?? []){
    const actual = kb(byType[resourceType] ?? 0);
    const ok = actual <= budget;
    rows.push(`| ${resourceType} | ${actual} KB | ${budget} KB | ${ok ? "ok":"OVER"} |`);
    if (!ok) violations.push(`${resourceType} is ${actual} KB, over the ${budget} KB budget`);
  }
  console.log("| resource | actual | budget | status |");
  console.log("|---|---|---|---|");
  rows.forEach((row) => console.log(row));
  if (violations.length) {
    console.error("\nBudget violations:\n" + violations.map((v) => `- ${v}`).join("\n"));
    process.exit(1);
  }
  console.log("\nAll resrouces are within budget.");
}
main();
  
