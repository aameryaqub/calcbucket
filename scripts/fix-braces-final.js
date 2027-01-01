const fs = require('fs');

// Fix all files: escape {{ and }} in JSX text and string literals
// In JSX/TSX, {{ becomes {{{{ and }} becomes }}}}

function escapeJsxBraces(content) {
  // First, fix latex strings in formulaBar and KaTeXBlock
  // These are in string literals: latex="..." 
  // We need to replace {{ with {{{{ and }} with }}}} in these strings
  
  // Pattern: latex="...{{...}}..."
  content = content.replace(/latex="([^"]*)/g, (match, inner) => {
    let fixed = inner
      .replace(/\{\{/g, '{{{{')
      .replace(/\}\}/g, '}}}}');
    return `latex="${fixed}`;
  });
  
  // Also fix JSX text content: <p>...{{...}}</p> -> <p>...{{{{...}}}}...</p>
  // But be careful not to break actual JSX expressions like {variable}
  // Only match patterns that look like math expressions
  content = content.replace(/(>[^<]*)\{\{([^}]+)\}\}([^<]*<)/g, (match, before, inner, after) => {
    return `${before}{{{{${inner}}}}}${after}`;
  });
  
  // Fix remaining patterns in text content
  content = content.replace(/b\^{\{\{m\+n\}\}\}/g, 'b^{{{{m+n}}}}');
  content = content.replace(/b\^{\{\{m\-n\}\}\}/g, 'b^{{{{m-n}}}}');
  content = content.replace(/b\^{\{\{mn\}\}\}/g, 'b^{{{{mn}}}}');
  content = content.replace(/b\^{\{\-\-n\}\}\}/g, 'b^{{{{-n}}}}');
  content = content.replace(/b\^{\{\{1\/n\}\}\}/g, 'b^{{{{1/n}}}}');
  content = content.replace(/16\^{\{\{3\/4\}\}\}/g, '16^{{{{3/4}}}}');
  content = content.replace(/16\^{\{\{1\/4\}\}\}/g, '16^{{{{1/4}}}}');
  content = content.replace(/b\^{\{\{1\/n\}\}\}/g, 'b^{{{{1/n}}}}');
  
  // Fix theorySection JSX text content
  content = content.replace(/b\^{\{\{m\+n\}\}\}/g, 'b^{{{{m+n}}}}');
  content = content.replace(/b\^{\{\{m\-n\}\}\}/g, 'b^{{{{m-n}}}}');
  content = content.replace(/b\^{\{\{mn\}\}\}/g, 'b^{{{{mn}}}}');
  content = content.replace(/b\^{\{\{-\-n\}\}\}/g, 'b^{{{{-n}}}}');
  content = content.replace(/b\^{\{\{1\/n\}\}\}/g, 'b^{{{{1/n}}}}');
  
  return content;
}

// Fix exponents page
let content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\exponents\\page.tsx', 'utf8');
content = escapeJsxBraces(content);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\exponents\\page.tsx', content);
console.log('Fixed exponents page braces');

// Fix probability page
content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\probability\\page.tsx', 'utf8');
content = escapeJsxBraces(content);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\probability\\page.tsx', content);
console.log('Fixed probability page braces');

// Fix scientific-notation page
content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\scientific-notation\\page.tsx', 'utf8');
content = escapeJsxBraces(content);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\scientific-notation\\page.tsx', content);
console.log('Fixed scientific-notation page braces');

// Fix trigonometry page (already fixed the < > but check braces)
content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\trigonometry\\page.tsx', 'utf8');
content = escapeJsxBraces(content);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\trigonometry\\page.tsx', content);
console.log('Fixed trigonometry page braces');

// Fix logarithm page
content = fs.readFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\logarithm\\page.tsx', 'utf8');
content = escapeJsxBraces(content);
fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\logarithm\\page.tsx', content);
console.log('Fixed logarithm page braces');

console.log('Done');