// Your Fridge's Funniest One-Line Complaint About You — make.fun entry.
// One line, 1-280 characters: the fridge has been babysitting your
// aspirational groceries next to the emergency bacon for three weeks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You bought oat milk for a 'new you,' then left me babysitting it next to the emergency bacon for three weeks.";
const CHAR_LIMIT = 280;

function checkLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("line is empty");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must stay on one line");
  }
  if (text !== text.trim()) {
    throw new Error("line must not carry leading or trailing space");
  }
  if (text.length > CHAR_LIMIT) {
    throw new Error(`line is ${text.length} chars, limit is ${CHAR_LIMIT}`);
  }
  if (/\t| {2}/.test(text)) {
    throw new Error("line must use single spaces only, no tabs");
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length}/${CHAR_LIMIT} characters`);
