// Usage: node brace-check.js [file]  — strips comments and strings, depth must end at 0 and never go below 0.
const fs = require('fs');
const file = process.argv[2] || 'hxh-youtube.user.css';
const src = fs.readFileSync(file, 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
let depth = 0, line = 1, minLine = 0;
for (const ch of src) {
  if (ch === '\n') line++;
  else if (ch === '{') depth++;
  else if (ch === '}' && --depth < 0 && !minLine) minLine = line;
}
if (minLine) console.log(`FAIL: depth below 0 near line ${minLine} (comment-stripped lines)`);
console.log(`${file}: final depth ${depth} ${depth === 0 && !minLine ? 'OK' : 'FAIL'}`);
process.exit(depth === 0 && !minLine ? 0 : 1);
