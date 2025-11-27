#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('📦 Creating YARR Modern project zip file...\n');

const projectRoot = process.cwd();
const zipFileName = 'yarr-modern.zip';

// Check if zip command is available
try {
  execSync('which zip', { stdio: 'ignore' });
} catch (error) {
  console.error('❌ Error: "zip" command not found.');
  console.error('Please install zip utility:');
  console.error('  - Ubuntu/Debian: sudo apt-get install zip');
  console.error('  - macOS: zip is pre-installed');
  console.error('  - Windows: Use 7-Zip or install via Git Bash');
  process.exit(1);
}

// List of files to include in the zip
const filesToInclude = [
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'index.html',
  '.gitignore',
  '.prettierrc',
  'README.md',
  'QUICKSTART.md',
  'MIGRATION.md',
  'TROUBLESHOOTING.md',
  'SUMMARY.md',
  'CHECKLIST.md',
  '.vscode/settings.json',
  '.vscode/extensions.json',
  'src/index.ts',
  'src/storage.ts',
  'src/events.ts',
  'src/renderer.ts',
  'src/utils.ts',
  'src/style.css',
  'src/virtual-dom.d.ts',
  'src/models/feeds.ts',
  'src/models/posts.ts',
  'src/components/main.ts',
  'src/components/sidebar.ts',
  'src/components/sidebar-feed-filter.ts',
  'src/components/sidebar-feed-list.ts',
  'src/components/sidebar-fetch-n-add-widget.ts',
  'src/components/posts-list.ts',
  'src/components/reader.ts',
  'tests/utils.test.ts'
];

// Check if all files exist
console.log('Checking files...');
let missingFiles = [];
filesToInclude.forEach(file => {
  if (!fs.existsSync(path.join(projectRoot, file))) {
    missingFiles.push(file);
  }
});

if (missingFiles.length > 0) {
  console.error('❌ Missing files:');
  missingFiles.forEach(file => console.error(`  - ${file}`));
  process.exit(1);
}

console.log('✅ All files present\n');

// Remove old zip if exists
if (fs.existsSync(zipFileName)) {
  fs.unlinkSync(zipFileName);
  console.log('🗑️  Removed old zip file\n');
}

// Create zip file
console.log('Creating zip archive...');
try {
  const fileList = filesToInclude.join(' ');
  execSync(`zip -r ${zipFileName} ${fileList}`, { stdio: 'inherit' });
  
  const stats = fs.statSync(zipFileName);
  const fileSizeInKB = (stats.size / 1024).toFixed(2);
  
  console.log('\n✅ Success!');
  console.log(`📦 Created: ${zipFileName}`);
  console.log(`📊 Size: ${fileSizeInKB} KB`);
  console.log(`📁 Location: ${path.join(projectRoot, zipFileName)}\n`);
  console.log('Next steps:');
  console.log('  1. Extract the zip file');
  console.log('  2. Run: npm install');
  console.log('  3. Run: npm run dev');
  console.log('  4. Open: http://localhost:8080\n');
} catch (error) {
  console.error('❌ Error creating zip file:', error.message);
  process.exit(1);
}
