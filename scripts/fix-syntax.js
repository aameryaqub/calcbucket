const fs = require('fs');

// Fix tier1.ts - remove extra closing brace
let tier1 = fs.readFileSync('content/tier1.ts', 'utf8');
tier1 = tier1.replace(/}\n};$/, '}');
fs.writeFileSync('content/tier1.ts', tier1);
console.log('Fixed tier1.ts');

// Fix tier2.ts - add missing commas between entries
let tier2 = fs.readFileSync('content/tier2.ts', 'utf8');
// Fix missing commas between object entries
tier2 = tier2.replace(/(\s+)}(\s*)\n(\s*)'(\/[^']+)':/g, '$1},\n$3\'$4\':');
fs.writeFileSync('content/tier2.ts', tier2);
console.log('Fixed tier2.ts');

// Fix tier3.ts - add missing commas between entries
let tier3 = fs.readFileSync('content/tier3.ts', 'utf8');
tier3 = tier3.replace(/(\s+)}(\s*)\n(\s*)'(\/[^']+)':/g, '$1},\n$3\'$4\':');
fs.writeFileSync('content/tier3.ts', tier3);
console.log('Fixed tier3.ts');

// Fix tier4.ts - add missing commas between entries
let tier4 = fs.readFileSync('content/tier4.ts', 'utf8');
tier4 = tier4.replace(/(\s+)}(\s*)\n(\s*)'(\/[^']+)':/g, '$1},\n$3\'$4\':');
fs.writeFileSync('content/tier4.ts', tier4);
console.log('Fixed tier4.ts');

console.log('All syntax fixes applied');