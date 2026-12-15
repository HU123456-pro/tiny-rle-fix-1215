const f = require('fs'), n = f.readdirSync('/input')[0];
const lines = f.readFileSync('/input/' + n, 'utf8').trim().split('\n');
const out = [];
for (let i = 1; i <= +lines[0]; i++) {
  out.push(lines[i].replace(/(.)\1*/g, (m, c) => m.length + c));
}
f.mkdirSync('/output', { recursive: true });
f.writeFileSync('/output/' + n.replace(/\.in$/, '.out'), out.join('\n') + '\n');
