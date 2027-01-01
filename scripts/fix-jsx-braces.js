const fs = require('fs');

// Fix all JSX text content with curly braces by escaping them
function escapeJsxBraces(content) {
  // Pattern: {text} in JSX text content -> {{text}}
  // This regex finds patterns like {m+n}, {mn}, {1/n}, etc. in JSX text nodes
  // We need to be careful to only match in JSX text, not in actual JS expressions
  
  // Replace patterns in JSX text content (inside <p>, <li>, <h3>, etc. elements)
  // These are typically in className="text-on-surface/70 font-mono">...{...}</p> contexts
  
  // Common patterns to escape:
  // b^{m+n} -> b^{{m+n}}
  // b^{m-n} -> b^{{m-n}}
  // b^{mn} -> b^{{mn}}
  // b^{-n} -> b^{{-n}}
  // b^{1/n} -> b^{{1/n}}
  // \sqrt[n]{b} -> \sqrt[n]{{b}} (but this is in latex, already fixed)
  // 16^{3/4} -> 16^{{3/4}}
  // 16^{1/4} -> 16^{{1/4}}
  
  content = content.replace(/b\^{\{?m\+n\}?\}/g, 'b^{{m+n}}');
  content = content.replace(/b\^{\{?m\-n\}?\}/g, 'b^{{m-n}}');
  content = content.replace(/b\^{\{?mn\}?\}/g, 'b^{{mn}}');
  content = content.replace(/b\^{\{?\-n\}?\}/g, 'b^{{-n}}');
  content = content.replace(/b\^{\{?1\/n\}?\}/g, 'b^{{1/n}}');
  content = content.replace(/16\^{\{?3\/4\}?\}/g, '16^{{3/4}}');
  content = content.replace(/16\^{\{?1\/4\}?\}/g, '16^{{1/4}}');
  content = content.replace(/2\^4/g, '2^4'); // This one is fine as is (no braces)
  
  // Also fix any remaining single-brace math expressions in JSX text
  // Pattern: {variable} where variable is a single letter or simple expression
  // But be careful not to match actual JSX expressions like {variable}
  
  return content;
}

// Fix exponents page
let content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\exponents\\page.tsx', 'utf8');
content = escapeJsxBraces(content);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\exponents\\page.tsx', content);
console.log('Fixed exponents page JSX braces');

// Fix probability page
content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\probability\\page.tsx', 'utf8');
content = escapeJsxBraces(content);
// Also fix probability-specific patterns
content = content.replace(/C\(n,k\)\=\\binom\{n\}\{k\}/g, 'C(n,r)=\\binom{n}{r}');
content = content.replace(/C\(n,r\)\=\\binom\{n\}\{r\}/g, 'C(n,r)=\\binom{n}{r}');
content = content.replace(/P\(n,r\)\=\\frac\{n\!\}\{\(n\-r\)\!\}/g, 'P(n,r)=\\frac{n!}{(n-r)!}');
content = content.replace(/P\(X\=k\)\=\\binom\{n\}\{k\}p\^k\(1\-p\)\^{\{?n\-k\}?\}/g, 'P(X=k)=\\binom{n}{k}p^k(1-p)^{{n-k}}');
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\probability\\page.tsx', content);
console.log('Fixed probability page JSX braces');

console.log('Done');