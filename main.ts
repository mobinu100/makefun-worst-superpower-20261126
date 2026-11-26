import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Worst Superpower: one line, at most 140 characters.
// A voicemail from the future that only reminds you of things you just did:
// time travel, zero foresight, maximum pointlessness.
// The "future" in this power is always five seconds ago, so every warning arrives as a rerun.
const LINE = "I can leave myself voicemails from the future, but only to remind me of things I just did.";

// The gate reads exactly one file, so its name is fixed here rather than typed twice.
const ENTRY_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, ENTRY_FILE), LINE + "\n", "utf8");
