#!/usr/bin/env bash
set -e
echo "Building BezzlePulse production bundle..."
rm -f dist/bezzlepulse_hostinger_upload.zip dist/bezzlepulse_hostinger_upload.tar.gz bezzlepulse_full_project.zip public/bezzlepulse_full_project.zip
npm run build

echo "1. Packaging static public_html bundle -> bezzlepulse_hostinger_upload.zip..."
python3 -c "
import zipfile, os
with zipfile.ZipFile('bezzlepulse_hostinger_upload.zip', 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk('dist'):
        for file in files:
            if file.endswith('.zip') or file.endswith('.tar.gz'):
                continue
            filePath = os.path.join(root, file)
            arcname = os.path.relpath(filePath, 'dist')
            zipf.write(filePath, arcname)
"

echo "2. Packaging COMPLETE FULL PROJECT -> bezzlepulse_full_project.zip..."
python3 -c "
import zipfile, os
EXCLUDE_DIRS = {'node_modules', '.git', '.aistudio', '.vite'}
EXCLUDE_FILES = {'bezzlepulse_hostinger_upload.zip', 'bezzlepulse_hostinger_upload.tar.gz', 'bezzlepulse_full_project.zip', 'debug.keystore'}
with zipfile.ZipFile('bezzlepulse_full_project.zip', 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk('.'):
        dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
        for file in files:
            if file in EXCLUDE_FILES or file.endswith('.zip') or file.endswith('.tar.gz'):
                continue
            filePath = os.path.join(root, file)
            arcname = os.path.relpath(filePath, '.')
            zipf.write(filePath, arcname)
"

echo "3. Verifying .zip integrity..."
python3 -m zipfile -t bezzlepulse_hostinger_upload.zip
python3 -m zipfile -t bezzlepulse_full_project.zip

cp bezzlepulse_full_project.zip public/bezzlepulse_full_project.zip

echo "4. Packaging .tar.gz archive -> bezzlepulse_hostinger_upload.tar.gz..."
tar -czf bezzlepulse_hostinger_upload.tar.gz -C dist .

ls -lh bezzlepulse_hostinger_upload.zip bezzlepulse_hostinger_upload.tar.gz bezzlepulse_full_project.zip
echo "All deployment archives built and verified!"
