import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Office Joke Laugh-Off: a single joke about office life,
// 97 characters — under the 200-character cap. The punchline is that
// the "team building" was just watching the manager make a deck about
// teamwork. No printer gags, no Monday gags: fresh office material,
// and the target is the meeting culture itself.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "Our team-building exercise was just watching the manager build a PowerPoint about teamwork."
);
