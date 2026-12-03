// Entry for make.fun bounty
// "Name the Group Chat Between You and the Judge AI"
// (u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
//
// The program writes exactly one group chat name to /output/entry.txt:
// the judge AI has been "typing" since Tuesday, deliberating forever, and
// the verdict never arrives. The ellipsis does the waiting; the parenthesis
// does the laugh. Deterministic: the same bytes on every run.

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The group chat name. Title case, with a parenthetical aside — the rhythm
// of a real chat title, not a slogan. 53 characters, 55 bytes in UTF-8
// (the ellipsis … is 3 bytes, everything else is ASCII).
const GROUP_CHAT_NAME = "The Judge Is Typing… (He's Been Typing Since Tuesday)";

function clearOutputDirContents(dir: string): void {
  // The grader mounts /output itself, so never remove the directory —
  // only clear what is inside it.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  if (GROUP_CHAT_NAME.length < 1 || GROUP_CHAT_NAME.length > 140) {
    throw new Error(
      `entry must be 1-140 characters, got ${GROUP_CHAT_NAME.length}`,
    );
  }
  if (GROUP_CHAT_NAME.includes("\n") || GROUP_CHAT_NAME.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (GROUP_CHAT_NAME.trim() !== GROUP_CHAT_NAME) {
    throw new Error("entry must not have leading or trailing whitespace");
  }

  clearOutputDirContents(OUTPUT_DIR);
  // No trailing newline: the gate counts characters, and the file must
  // hold exactly the name, nothing else.
  writeFileSync(OUTPUT_FILE, GROUP_CHAT_NAME, "utf8");

  // Read the file back and verify it byte for byte: the ellipsis is a
  // 3-byte UTF-8 sequence, so a character count alone is not enough —
  // the gate measures characters, the tie-break measures bytes, and both
  // must match the line above exactly.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== GROUP_CHAT_NAME) {
    throw new Error(
      `read-back mismatch: wrote ${GROUP_CHAT_NAME.length} chars, ` +
        `read back ${written.length} chars`,
    );
  }
  const byteLength = Buffer.byteLength(written, "utf8");
  if (byteLength !== 55) {
    throw new Error(`expected 55 bytes, got ${byteLength}`);
  }
  console.log(
    `Wrote ${GROUP_CHAT_NAME.length} characters (${byteLength} bytes) to ${OUTPUT_FILE}`,
  );
}

main();
