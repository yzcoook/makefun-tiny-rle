// Tiny RLE encoder: read the single input file, drop its header line, and
// run-length encode the payload as <count><char> pairs into the output file.
const fs = require('fs');
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = String(fs.readdirSync(inputDir));
const raw = String(fs.readFileSync(inputDir + '/' + name));
const payload = raw.slice(raw.indexOf('\n') + 1);
if (!name) throw new Error('no input file found');
let encoded = '';
for (let i = 0; i < payload.length;) {
  let j = i + 1;
  while (j < payload.length && payload[j] === payload[i]) j++;
  encoded += (j - i) + payload[i];
  i = j;
}
fs.writeFileSync(outputDir + '/' + name.replace(/in$/, 'out'), encoded);
