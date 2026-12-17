import { mkdirSync, writeFileSync } from "node:fs";

const entry = "You watered the fake plant twice. I watched from my dry pot. I have roots, and somehow I still felt it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
