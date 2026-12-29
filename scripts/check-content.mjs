// Lists what still needs filling in before launch: placeholders and brand files.
import fs from "node:fs";

const lines = fs.readFileSync("content/site.ts", "utf8").split("\n");
const found = [];
let inComment = false;

lines.forEach((line, index) => {
  if (line.includes("/*")) inComment = true;
  if (!inComment) {
    for (const [match] of line.matchAll(/\[[A-Z][A-Z _]+\]/g)) {
      found.push(`  line ${String(index + 1).padStart(3)}  ${match}`);
    }
  }
  if (line.includes("*/")) inComment = false;
});

const files = [
  "logo-transparent-for-dark-bg.png",
  "logo-transparent-for-light-bg.png",
  "exora-logo-animation.mp4",
  ...Array.from({ length: 6 }, (_, i) => `reels/reel-${i + 1}.mp4`),
];
const missing = files.filter((file) => !fs.existsSync(`public/${file}`));
const drafts = lines.filter((line) => /needsReview: true/.test(line)).length;

console.log(`\nPlaceholders left in content/site.ts: ${found.length}`);
if (found.length) console.log(found.join("\n"));
console.log(`\nFAQ answers still marked as drafts: ${drafts}`);
console.log(`\nBrand files missing from /public: ${missing.length}`);
if (missing.length) console.log(missing.map((file) => `  ${file}`).join("\n"));
console.log("");
