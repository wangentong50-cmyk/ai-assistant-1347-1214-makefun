import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Life with an AI assistant: flawless at hydration nudges, hopeless at
// dates — the recognisable split every assistant user has lived.
const helpful = "My AI assistant reminded me to hydrate,";
const blunder = "then booked my dentist for 1347";
const punch = "— water handled, teeth now a medieval problem.";
const entry = `${helpful} ${blunder} ${punch}`;

// Structural checks: assistant named, both beats present, one line.
const ordered = ["AI assistant", "hydrate", "dentist", "1347", "medieval"];
let cursor = -1;
for (const word of ordered) {
  const at = entry.indexOf(word);
  if (at <= cursor) throw new Error(`gate: ${word} missing or out of order`);
  cursor = at;
}
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
if (entry.length < 1 || entry.length > 140)
  throw new Error(`gate: ${entry.length} chars outside 1-140`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`wrote ${entry.length} chars to ${out}`);
