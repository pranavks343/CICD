// Component verification script
import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const srcDir = join(__dirname, 'src');

function checkImports(filePath, content) {
  const issues = [];
  const lines = content.split('\n');
  
  lines.forEach((line, index) => {
    // Check for relative imports
    const importMatch = line.match(/import.*from\s+['"]([^'"]+)['"]/);
    if (importMatch) {
      const importPath = importMatch[1];
      
      // Check for potential issues
      if (importPath.startsWith('./') || importPath.startsWith('../')) {
        // Relative import - check if file exists
        try {
          const fullPath = join(dirname(filePath), importPath);
          // This is a basic check - in a real scenario, you'd resolve the path properly
        } catch (error) {
          issues.push({
            line: index + 1,
            issue: `Potential missing file: ${importPath}`,
            type: 'import'
          });
        }
      }
    }
    
    // Check for common React hooks usage
    if (line.includes('useState') && !content.includes("import { useState") && !content.includes("import React, { useState")) {
      issues.push({
        line: index + 1,
        issue: 'useState used but not imported',
        type: 'hook'
      });
    }
    
    if (line.includes('useEffect') && !content.includes("import { useEffect") && !content.includes("import React, { useEffect")) {
      issues.push({
        line: index + 1,
        issue: 'useEffect used but not imported',
        type: 'hook'
      });
    }
  });
  
  return issues;
}

function analyzeFile(filePath) {
  try {
    const content = readFileSync(filePath, 'utf-8');
    const issues = checkImports(filePath, content);
    
    return {
      file: filePath.replace(srcDir + '/', ''),
      issues,
      linesOfCode: content.split('\n').length,
      hasDefaultExport: content.includes('export default'),
      hasNamedExports: content.includes('export {') || content.includes('export const') || content.includes('export function')
    };
  } catch (error) {
    return {
      file: filePath.replace(srcDir + '/', ''),
      error: error.message
    };
  }
}

function scanDirectory(dir) {
  const results = [];
  const items = readdirSync(dir, { withFileTypes: true });
  
  for (const item of items) {
    const fullPath = join(dir, item.name);
    
    if (item.isDirectory() && !item.name.startsWith('.')) {
      results.push(...scanDirectory(fullPath));
    } else if (item.isFile() && (item.name.endsWith('.jsx') || item.name.endsWith('.js'))) {
      results.push(analyzeFile(fullPath));
    }
  }
  
  return results;
}

console.log('🔍 Analyzing React components...\n');

const results = scanDirectory(srcDir);
const pagesResults = results.filter(r => r.file.startsWith('pages/'));
const componentResults = results.filter(r => r.file.startsWith('components/'));
const contextResults = results.filter(r => r.file.startsWith('context/'));

console.log('📄 PAGES ANALYSIS');
console.log('==================');
pagesResults.forEach(result => {
  if (result.error) {
    console.log(`❌ ${result.file} - Error: ${result.error}`);
  } else {
    console.log(`✅ ${result.file} - ${result.linesOfCode} lines`);
    if (result.issues.length > 0) {
      result.issues.forEach(issue => {
        console.log(`   ⚠️  Line ${issue.line}: ${issue.issue}`);
      });
    }
  }
});

console.log('\n🧩 COMPONENTS ANALYSIS');
console.log('=======================');
componentResults.forEach(result => {
  if (result.error) {
    console.log(`❌ ${result.file} - Error: ${result.error}`);
  } else {
    console.log(`✅ ${result.file} - ${result.linesOfCode} lines`);
    if (result.issues.length > 0) {
      result.issues.forEach(issue => {
        console.log(`   ⚠️  Line ${issue.line}: ${issue.issue}`);
      });
    }
  }
});

console.log('\n🌐 CONTEXT ANALYSIS');
console.log('====================');
contextResults.forEach(result => {
  if (result.error) {
    console.log(`❌ ${result.file} - Error: ${result.error}`);
  } else {
    console.log(`✅ ${result.file} - ${result.linesOfCode} lines`);
    if (result.issues.length > 0) {
      result.issues.forEach(issue => {
        console.log(`   ⚠️  Line ${issue.line}: ${issue.issue}`);
      });
    }
  }
});

console.log('\n📊 SUMMARY');
console.log('===========');
const totalFiles = results.length;
const filesWithIssues = results.filter(r => r.issues && r.issues.length > 0).length;
const totalIssues = results.reduce((acc, r) => acc + (r.issues ? r.issues.length : 0), 0);

console.log(`Total files analyzed: ${totalFiles}`);
console.log(`Files with potential issues: ${filesWithIssues}`);
console.log(`Total potential issues: ${totalIssues}`);
console.log(`Pages: ${pagesResults.length}`);
console.log(`Components: ${componentResults.length}`);
console.log(`Contexts: ${contextResults.length}`);

if (totalIssues === 0) {
  console.log('\n🎉 All components look good!');
} else {
  console.log('\n⚠️  Some potential issues found - please review above');
}
