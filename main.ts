// Keterlambatan pagi ini bukan soal macet atau alarm,
// melainkan kambing milik Pak Dedi yang lapar.
// Bus pass pukul 7:12 tergeletak di teras rumah,
// dan kambing itu memakannya tanpa ragu sedikit pun.
// Pengejaran sejauh tiga jalan membuat usaha itu terasa nyata,
// tetapi yang akhirnya tiba justru kambingnya sendiri.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late: Pak Dedi's goat ate my 7:12 bus pass off the porch, so I chased it three streets and arrived with the goat, not the pass.";

if (line.length < 1 || line.length > 159) {
  throw new Error(`entry length ${line.length} outside 1-159`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if ((line.match(/\./g) || []).length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be a single sentence");
}
for (const required of ["Pak Dedi", "goat", "7:12", "three streets"]) {
  if (!line.includes(required)) {
    throw new Error(`entry missing required detail: ${required}`);
  }
}
if (line.trim() !== line) {
  throw new Error("entry must not have surrounding whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
