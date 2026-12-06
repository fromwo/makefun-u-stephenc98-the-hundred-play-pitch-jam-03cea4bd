import { mkdirSync, writeFileSync } from "node:fs";

const PITCH = [
  "Starlight Inn",
  "You run the front desk of a hotel where retired stars check in to rest — and every star is a terrible guest.",
  "The bell rings, a sulking star slides its mood card across the desk, and you have thirty seconds to find the one room that soothes its light before it storms out.",
  "Each night deals twelve new stars from a deck of sixty, each with its own quirk, and the inn's rooms reshuffle, so no two shifts play alike and there is always one more regular to win over.",
].join("\n");

const lines = PITCH.split("\n");
if (PITCH.length < 1 || PITCH.length > 800) {
  throw new Error(`pitch must be 1-800 characters, got ${PITCH.length}`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be blank");
}
if (lines.length !== 4) {
  throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
}
for (const [i, line] of lines.entries()) {
  if (line.trim().length === 0) {
    throw new Error(`line ${i + 1} must not be empty`);
  }
}
const words = PITCH.split(/\s+/).filter(Boolean).length;
if (words > 120) {
  throw new Error(`pitch must be at most 120 words, got ${words}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
console.log(`wrote ${PITCH.length} characters, ${words} words`);
