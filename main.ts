import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Worst Superpower: one line, at most 140 characters.
// A voicemail from the future that only reminds you of things you just did:
// time travel, zero foresight, maximum pointlessness.
const LINE = "I can leave myself voicemails from the future, but only to remind me of things I just did.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
