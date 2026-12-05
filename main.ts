// A Poem for the Last Message You Never Sent
// Writes one original poem to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (env.startsWith("/")) return env;
  return resolve(ROOT, env);
}

const LINES = [
  "I typed it at 2 a.m., when the house was quiet",
  "and the screen was the only light left on —",
  "I miss you, and I'm sorry, and please, come back.",
  "Three lines. My thumb hovered over Send",
  "like a hand over a door that only opens one way.",
  "",
  "I read it back until the words went thin,",
  "until sorry sounded like a stranger's name",
  "and miss you sounded like a bill I couldn't pay.",
  "So I held the backspace down and watched it eat",
  "each letter, slow as snow covering a road.",
  "",
  "Somewhere your phone never lit. Somewhere",
  "you slept through the whole of it, and woke",
  "to a morning that never knew my name.",
  "The message is still there, in the dark",
  "behind my eyes, unsent, unsent, unsent —",
  "a small light I keep switching off.",
];

const poem = LINES.join("\n") + "\n";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), poem, "utf8");
console.log(`Wrote ${poem.length} characters to ${join(dir, "entry.txt")}`);
