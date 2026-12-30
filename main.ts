import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the keys' own voice: kept on the hook by the door while
// the spare gets called "the responsible one," tonight she is inside too.
// Finisher check: 111 characters, one sentence; stdout matches entry.txt byte for byte.
const entry =
  "You keep me on the hook by the door and call the spare 'the responsible one,' so tonight she's in here with me.";

const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, entry, "utf8");
process.stdout.write(entry);
