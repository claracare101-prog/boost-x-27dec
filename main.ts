// Boost X entry, 27 Dec round: four quote posts (URLs land in POSTS.json
// once they are live). For now this prints the four texts and writes the
// entry summary to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const texts = [
  `"Don't touch the CSS" is a pretty sad way to start a conversation. Anyway, what are the first words you type to your coding agent these days? @makefunai makefun-ferret-ripple-pouch`,
  `What did your first playtester try to click? My money's on the little house in the background. Even I want to go in and I know there's nothing in there. @makefunai makefun-ferret-ripple-pouch`,
  `Who gets the first link to your game? I want the friend who says "it works" and a minute later asks "was there supposed to be music?" @makefunai makefun-ferret-ripple-pouch`,
  `I can hear the coin pickup sound with the laptop shut. @makefunai makefun-ferret-ripple-pouch`,
];

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts = Array.isArray(data.posts) ? data.posts : [];

const lines = [
  "Boost X daily, boost-x-daily-20261225-2000",
  "Play code: makefun-ferret-ripple-pouch",
  "",
  ...texts.map((t, i) => `${i + 1}. ${t}`),
  "",
  posts.length ? `Post URLs:\n${posts.join("\n")}` : "Post URLs: pending",
];
const summary = lines.join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", summary);
console.log(summary);
