// One-line late excuse: a single sentence (1-160 chars) for /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm 23 minutes late: at 8:41 the turnstile insisted I was already inside, so guard Marta kept me out while my badge did standup without me.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", excuse, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", excuse, "utf8");
}
