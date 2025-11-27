import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const REQUIRED_FILES = [
  'src/lib/data.ts',
  'src/components/gallery/FilterBar.tsx',
  'src/app/work/page.tsx',
  'src/components/ui/Navigation.tsx'
];

console.log('🔍 Starting Build & File Verification...\n');

let errorCount = 0;

// 1. Verify File Existence & Readability
console.log('1. Checking File Integrity:');
REQUIRED_FILES.forEach(file => {
  try {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, 'utf8');
      if (content.length > 0) {
        console.log(`  ✅ ${file} (Readable, ${content.length} bytes)`);
      } else {
        console.log(`  ⚠️ ${file} (Exists but EMPTY)`);
        errorCount++;
      }
    } else {
      console.log(`  ❌ ${file} (MISSING)`);
      errorCount++;
    }
  } catch (err) {
    console.log(`  ❌ ${file} (Error reading: ${err.message})`);
    errorCount++;
  }
});

// 2. Dry Run Build (Type Check)
console.log('\n2. Running Type Check (Build Simulation):');
try {
  execSync('npx tsc --noEmit', { stdio: 'inherit' });
  console.log('  ✅ Type check passed');
} catch (err) {
  console.log('  ❌ Type check failed');
  errorCount++;
}

console.log(`\nVerification Complete. ${errorCount} errors found.`);
if (errorCount > 0) {
  console.log('⚠️  Fixes required before proceeding.');
  process.exit(1);
} else {
  console.log('✅ System ready.');
}
