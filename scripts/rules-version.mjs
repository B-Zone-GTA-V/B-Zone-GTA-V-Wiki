// `npm run rules:updated` sets updatedAt to today (Bucharest time).
import { writeFileSync } from "node:fs";

const FILE = new URL("../docs/public/rules-version.json", import.meta.url);

// en-CA formats as YYYY-MM-DD.
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Bucharest",
}).format(new Date());

writeFileSync(FILE, `${JSON.stringify({ updatedAt: today }, null, 2)}\n`);
console.log(
  `rules-version.json: updatedAt set to ${today}. Commit it with your rules change.`,
);
