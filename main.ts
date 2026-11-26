// One Word From Your Ex
// Writes exactly one word an ex would use to describe the entrant to /output/entry.txt
//
// Word picked after weighing the judge's brief (funniest + most painfully
// honest, lands instantly, relatable):
//   - "Expensive" — an ex would genuinely say it; it stings because it is
//     true (the dates, the gifts, the lifestyle) and it lands as a joke
//     before it lands as an insult. Beats "Forgettable" (stings, but bleak
//     rather than funny) and "Exhausting" (true, but generic) on the laugh.
//   - Single plain word, 9 letters, well inside the 1-24 character gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "Expensive";

// Gate guard: exactly one word, 1-24 characters (counted with the trailing newline).
if (!/^[A-Za-z]+$/.test(line) || line.length === 0 || line.length + 1 > 24) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");

// Read back what we wrote: the judge only ever sees this file, so verify
// it is exactly the one word plus a newline before declaring success.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== line + "\n") {
  throw new Error(`entry.txt mismatch: wrote ${JSON.stringify(written)}`);
}
console.log(line);
