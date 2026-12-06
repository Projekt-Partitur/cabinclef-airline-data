// Error reports in this repository: thank the reporter, and close a report once the airline's page
// has been read again. Run by .github/workflows/reports.yml. Needs GH_TOKEN and GH_REPO.
//   node .github/scripts/reports.mjs welcome <issue number>
//   node .github/scripts/reports.mjs close
// The text of a report is other people's text. This script only ever takes one thing from it: the
// airline chosen in the form, and only if it is an airline in airlines.json.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** The airline id chosen in the report form ("Air Canada [air-canada]"), or null. */
export function airlineFromBody(body, ids) {
  const m = /^###\s+Airline\s*\n+\s*.*\[([a-z0-9-]{1,60})\]\s*$/m.exec(String(body ?? "").replaceAll("\r", ""));
  return m && ids.includes(m[1]) ? m[1] : null;
}

/** What to do with an open report, given the airline's public entry. */
export function outcome(createdAt, airline) {
  const day = String(createdAt).slice(0, 10);
  if (!airline) return { close: false };
  if (airline.changed > day) return { close: true, comment: `We read ${airline.name}'s page again and updated the entry on ${airline.changed}. Thank you for the report. If something is still wrong, please open a new report.` };
  if (airline.checked > day) return { close: true, comment: `We read ${airline.name}'s page again on ${airline.checked} and it matched the entry, so nothing was changed. If you still see a difference, please open a new report and point to the exact line on the airline's page.` };
  return { close: false };
}

export const WELCOME = "Thank you. This airline's page is now at the front of the queue for a fresh read, usually within a day. The data is changed only after the airline's own page has been checked, and this report is closed with the result.\n\nThis is an automatic reply from CabinClef.";
export const NO_AIRLINE = "Thank you. This report does not name an airline from the list, so it cannot be checked automatically. Please use the report form and choose the airline.\n\nThis is an automatic reply from CabinClef.";

async function gh(path, method = "GET", body) {
  const r = await fetch(`https://api.github.com/repos/${process.env.GH_REPO}${path}`, {
    method, body: body ? JSON.stringify(body) : undefined,
    headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
  });
  if (!r.ok) throw new Error(`GitHub ${method} ${path}: ${r.status}`);
  return r.json();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const airlines = JSON.parse(readFileSync(new URL("../../airlines.json", import.meta.url), "utf8")).airlines;
  const ids = airlines.map((a) => a.id);
  const [cmd, n] = process.argv.slice(2);
  if (cmd === "welcome" && /^\d+$/.test(n ?? "")) {
    const issue = await gh(`/issues/${n}`);
    await gh(`/issues/${n}/comments`, "POST", { body: airlineFromBody(issue.body, ids) ? WELCOME : NO_AIRLINE });
  } else if (cmd === "close") {
    const open = await gh("/issues?state=open&labels=report&per_page=100");
    for (const issue of open) {
      if (issue.pull_request) continue;
      const id = airlineFromBody(issue.body, ids);
      const o = outcome(issue.created_at, airlines.find((a) => a.id === id));
      if (!o.close) continue;
      await gh(`/issues/${issue.number}/comments`, "POST", { body: o.comment });
      await gh(`/issues/${issue.number}`, "PATCH", { state: "closed", state_reason: "completed" });
      console.log(`closed report ${issue.number} (${id})`);
    }
  } else { console.error("usage: reports.mjs welcome <number> | close"); process.exit(1); }
}
