// Your Cat's One-Line Review of Your Life Choices
// make.fun bounty entry: a program that writes one line to /output/entry.txt.
//
// The line itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Performance review, human: naps in my sunbeam, works late for a box that never opens, dates people I have not approved. Verdict: keep - the lap is warm.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
