import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import chalk from 'chalk'; // We'll assume chalk is available or use standard colors if not

// Simple color codes if chalk isn't available
const colors = {
    red: (msg) => `\x1b[31m${msg}\x1b[0m`,
    green: (msg) => `\x1b[32m${msg}\x1b[0m`,
    yellow: (msg) => `\x1b[33m${msg}\x1b[0m`,
    blue: (msg) => `\x1b[34m${msg}\x1b[0m`,
    bold: (msg) => `\x1b[1m${msg}\x1b[0m`,
};

const REQUIRED_FILES = [
    // Core
    'src/app/layout.tsx',
    'src/app/page.tsx',
    'src/app/globals.css',
    'tailwind.config.ts',

    // Navigation (Sprint 1.1)
    'src/components/ui/Navigation.tsx',

    // Pages (Sprint 1.2)
    'src/app/about/page.tsx',
    'src/app/contact/page.tsx',

    // Gallery (Sprint 2.1)
    'src/components/gallery/MasonryGallery.tsx',
    'src/components/gallery/Lightbox.tsx',
    'src/app/gallery/page.tsx',
];

const REPORT_FILE = 'validation-report.md';

function runCommand(command) {
    try {
        execSync(command, { stdio: 'pipe' });
        return { success: true, output: '' };
    } catch (error) {
        return { success: false, output: error.stdout?.toString() + error.stderr?.toString() };
    }
}

function validate() {
    console.log(colors.bold('\n🔍 Starting Project Validation...\n'));

    const report = {
        timestamp: new Date().toISOString(),
        files: { missing: [], present: [] },
        build: { status: 'pending', output: '' },
        lint: { status: 'pending', output: '' },
        typeCheck: { status: 'pending', output: '' },
    };

    // 1. Check Files
    console.log(colors.blue('Checking required files...'));
    REQUIRED_FILES.forEach(file => {
        if (fs.existsSync(file)) {
            report.files.present.push(file);
        } else {
            console.log(colors.red(`  ✗ Missing: ${file}`));
            report.files.missing.push(file);
        }
    });
    if (report.files.missing.length === 0) {
        console.log(colors.green('  ✓ All required files present'));
    }

    // 2. Type Check
    console.log(colors.blue('\nRunning Type Check...'));
    const typeCheck = runCommand('npx tsc --noEmit');
    report.typeCheck.status = typeCheck.success ? 'pass' : 'fail';
    report.typeCheck.output = typeCheck.output;
    if (typeCheck.success) {
        console.log(colors.green('  ✓ TypeScript checks passed'));
    } else {
        console.log(colors.red('  ✗ TypeScript errors found'));
    }

    // 3. Linting
    console.log(colors.blue('\nRunning Linter...'));
    const lintCheck = runCommand('npm run lint');
    report.lint.status = lintCheck.success ? 'pass' : 'fail';
    report.lint.output = lintCheck.output;
    if (lintCheck.success) {
        console.log(colors.green('  ✓ Linting passed'));
    } else {
        console.log(colors.yellow('  ⚠ Linting issues found (attempting fix...)'));
        // Attempt fix
        runCommand('npm run lint -- --fix');
        const lintFixCheck = runCommand('npm run lint');
        if (lintFixCheck.success) {
            console.log(colors.green('  ✓ Linting fixed automatically'));
            report.lint.status = 'fixed';
        } else {
            console.log(colors.red('  ✗ Linting issues persist'));
        }
    }

    // Generate Report
    const reportContent = `# Validation Report - ${report.timestamp}

## 1. File Structure
**Missing Files:**
${report.files.missing.length > 0 ? report.files.missing.map(f => `- [ ] ${f}`).join('\n') : '- None'}

**Present Files:**
${report.files.present.map(f => `- [x] ${f}`).join('\n')}

## 2. Type Check
Status: **${report.typeCheck.status.toUpperCase()}**
${report.typeCheck.status === 'fail' ? '```\n' + report.typeCheck.output + '\n```' : ''}

## 3. Linting
Status: **${report.lint.status.toUpperCase()}**
${report.lint.status === 'fail' ? '```\n' + report.lint.output + '\n```' : ''}
`;

    fs.writeFileSync(REPORT_FILE, reportContent);
    console.log(colors.bold(`\n📄 Report generated: ${REPORT_FILE}`));

    if (report.files.missing.length > 0) {
        console.log(colors.yellow('\n⚠️  Action Required: Missing files detected.'));
        console.log('Run the recovery steps to generate these files.');
    }
}

validate();
