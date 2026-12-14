// One excuse, offered plainly: the confession lands because the
// supposed review process turns out to be a loop of one person.
// No alibi is borrowed from traffic, weather, or broken tools;
// the delay is owned, which is what makes it forgivable.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I kept saying it was in review, which was technically true: I opened it daily, sighed at it, and requested changes from myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", { encoding: "utf8", mode: 0o644 });
// A plain admission often travels further than a grand explanation.
