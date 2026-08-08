const fs = require('fs');
const path = require('path');

const replacements = {
  'bg-slate-900': 'bg-slate-50 dark:bg-slate-900',
  'bg-slate-800': 'bg-slate-100 dark:bg-slate-800',
  'text-slate-400': 'text-slate-600 dark:text-slate-400',
  'text-slate-300': 'text-slate-700 dark:text-slate-300',
  'border-white/10': 'border-slate-200 dark:border-white/10',
  'border-white/20': 'border-slate-300 dark:border-white/20',
  'bg-slate-900/50': 'bg-slate-100/50 dark:bg-slate-900/50',
  'bg-slate-900/80': 'bg-slate-100/80 dark:bg-slate-900/80',
  'bg-slate-900/60': 'bg-slate-100/60 dark:bg-slate-900/60',
  'bg-slate-900/40': 'bg-slate-100/40 dark:bg-slate-900/40',
  'text-white': 'text-slate-900 dark:text-white',
  'text-slate-100': 'text-slate-800 dark:text-slate-100'
};

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Only replace inside className="..." or className={`...`}
  content = content.replace(/className=(["'{`])(.*?)(["'}`])/g, (match, p1, classes, p3) => {
    let newClasses = classes;
    for (const [oldCls, newCls] of Object.entries(replacements)) {
      // Avoid replacing if it already has dark: prefix
      const regex = new RegExp(`(?<!dark:)\\b${oldCls.replace(/\//g, '\\/')}\\b`, 'g');
      newClasses = newClasses.replace(regex, newCls);
    }
    return `className=${p1}${newClasses}${p3}`;
  });

  if (content !== original) {
    fs.writeFileSync(filePath, content);
    console.log(`Updated: ${filePath}`);
  }
}

function walk(dir) {
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      walk(filePath);
    } else if (filePath.endsWith('.tsx') && !filePath.includes('ThemeProvider.tsx') && !filePath.includes('ThemeToggle.tsx') && !filePath.includes('layout.tsx') && !filePath.includes('page.tsx')) {
       // Note: we will include page.tsx by modifying the condition
    }
    
    if(stat.isFile() && filePath.endsWith('.tsx') && !filePath.includes('ThemeProvider.tsx') && !filePath.includes('ThemeToggle.tsx')) {
       processFile(filePath);
    }
  }
}

walk('./src');
console.log('Sweep complete.');
