import { mkdirSync, writeFileSync } from "node:fs";
const excuse = "Sorry, I typed 'on my way' at 6:42, never hit send, then spent two days annoyed you hadn't replied to the message still sitting in my drafts.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
