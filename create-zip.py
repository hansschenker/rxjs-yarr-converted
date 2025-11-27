#!/usr/bin/env python3
"""
Create a zip file of the YARR Modern project
Works on Windows, macOS, and Linux
"""

import os
import zipfile
from pathlib import Path

def create_project_zip():
    print("📦 Creating YARR Modern project zip file...\n")
    
    # Files to include in the zip
    files_to_include = [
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
    ]
    
    project_root = Path.cwd()
    zip_filename = 'yarr-modern.zip'
    
    # Check if all files exist
    print("Checking files...")
    missing_files = []
    for file_path in files_to_include:
        full_path = project_root / file_path
        if not full_path.exists():
            missing_files.append(file_path)
    
    if missing_files:
        print("❌ Missing files:")
        for file in missing_files:
            print(f"  - {file}")
        return False
    
    print("✅ All files present\n")
    
    # Remove old zip if exists
    zip_path = project_root / zip_filename
    if zip_path.exists():
        zip_path.unlink()
        print("🗑️  Removed old zip file\n")
    
    # Create zip file
    print("Creating zip archive...")
    try:
        with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
            for file_path in files_to_include:
                full_path = project_root / file_path
                arcname = f"yarr-modern/{file_path}"
                zipf.write(full_path, arcname)
                print(f"  ✓ Added: {file_path}")
        
        # Get file size
        file_size_kb = zip_path.stat().st_size / 1024
        
        print(f"\n✅ Success!")
        print(f"📦 Created: {zip_filename}")
        print(f"📊 Size: {file_size_kb:.2f} KB")
        print(f"📁 Location: {zip_path}\n")
        print("Next steps:")
        print("  1. Extract the zip file")
        print("  2. cd yarr-modern")
        print("  3. npm install")
        print("  4. npm run dev")
        print("  5. Open: http://localhost:8080\n")
        
        return True
        
    except Exception as e:
        print(f"❌ Error creating zip file: {e}")
        return False

if __name__ == "__main__":
    success = create_project_zip()
    exit(0 if success else 1)
    