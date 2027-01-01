const fs = require('fs');

// Fix exponents page
let content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\exponents\\page.tsx', 'utf8');
content = content.replace(
  'formulaBar={<KaTeXBlock latex="b^n,  b^{1/n} = \\sqrt[n]{b},  b^{-n} = 1/b^n,  (b^m)^n = b^{mn}" displayMode />}',
  'formulaBar={<KaTeXBlock latex="b^n,  b^{{1/n}} = \\sqrt[n]{{b}},  b^{{-n}} = 1/b^n,  (b^m)^n = b^{{mn}}" displayMode />}'
);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\exponents\\page.tsx', content);
console.log('Fixed exponents page');

// Fix probability page
content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\probability\\page.tsx', 'utf8');
content = content.replace(
  'formulaBar={<KaTeXBlock latex="C(n,r)=\\binom{n}{r}=\\frac{n!}{r!(n-r)!}\\quad P(n,r)=\\frac{n!}{(n-r)!}\\quad P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}" displayMode />}',
  'formulaBar={<KaTeXBlock latex="C(n,r)=\\binom{n}{r}=\\frac{n!}{r!(n-r)!}\\quad P(n,r)=\\frac{n!}{(n-r)!}\\quad P(X=k)=\\binom{n}{k}p^k(1-p)^{{n-k}}" displayMode />}'
);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\probability\\page.tsx', content);
console.log('Fixed probability page');

console.log('Done');