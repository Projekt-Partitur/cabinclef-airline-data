// Brings this repository up to date with the files CabinClef publishes at https://cabinclef.com/data/open/.
// Run by .github/workflows/update.yml. It writes only the four files listed in FILES, and only when they
// belong together and look like the dataset that is here now; otherwise it stops and changes nothing.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const FROM = "https://cabinclef.com/data/open/";
/** Published name -> where it goes in this repository. */
export const FILES = { "airlines.json": "airlines.json", "verdicts.csv": "verdicts.csv", "README.md": "README.md", "report.yml": ".github/ISSUE_TEMPLATE/report.yml" };

/** Why the new files can't replace the current ones, or null when they can. */
export function problem(files, current) {
  let next;
  try { next = JSON.parse(files["airlines.json"]); } catch { return "airlines.json is not JSON"; }
  if (next?.schemaVersion !== current.schemaVersion) return `schema version ${next?.schemaVersion}, expected ${current.schemaVersion}`;
  if (next.license !== current.license || !Array.isArray(next.airlines)) return "not the CabinClef dataset";
  const ids = new Set(next.airlines.map((a) => a.id)), gone = current.airlines.filter((a) => !ids.has(a.id)).map((a) => a.id);
  if (gone.length) return `missing: ${gone.join(", ")}`;
  if (!(next.lastChecked >= current.lastChecked)) return `older than the data here (${next.lastChecked} before ${current.lastChecked})`;
  const rows = files["verdicts.csv"].trimEnd().split("\n");
  if (!rows[0].startsWith("airline_id,") || rows.length !== 1 + next.airlines.length * next.instruments.length) return "verdicts.csv does not match airlines.json";
  if (!files["README.md"].includes(`${next.airlines.length} airlines`)) return "README.md does not match airlines.json";
  if (!files["report.yml"].includes("name: Report an error") || next.airlines.some((a) => !files["report.yml"].includes(`[${a.id}]`))) return "report.yml does not match airlines.json";
  return null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const here = (p) => new URL("../../" + p, import.meta.url), files = {};
  for (const name of Object.keys(FILES)) {
    const r = await fetch(FROM + name, { signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error(`${FROM + name}: ${r.status}`);
    files[name] = await r.text();
  }
  const why = problem(files, JSON.parse(readFileSync(here("airlines.json"), "utf8")));
  if (why) throw new Error("Nothing was updated. " + why);
  for (const [name, to] of Object.entries(FILES)) writeFileSync(here(to), files[name]);
  const next = JSON.parse(files["airlines.json"]);
  console.log(`${next.airlines.length} airlines, checked to ${next.lastChecked}`);
}
