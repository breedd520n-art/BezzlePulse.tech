#!/usr/bin/env bash
set -e

echo "=== BezzlePulse Hostinger Archive Deployment Batch ==="
TARGET_DIR="${1:-$HOME/domains/bezzlepulse.tech/public_html}"
if [ ! -d "$TARGET_DIR" ]; then
  if [ -d "$HOME/public_html" ]; then
    TARGET_DIR="$HOME/public_html"
  else
    mkdir -p "$HOME/bezzlepulse/public_html"
    TARGET_DIR="$HOME/bezzlepulse/public_html"
  fi
fi

echo "Deploying into: $TARGET_DIR"
cd "$TARGET_DIR"

echo "Downloading BezzlePulse archive (.zip)..."
if curl -fsSL -o bezzlepulse_hostinger_upload.zip "https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app/api/hostinger-package.zip" && unzip -tq bezzlepulse_hostinger_upload.zip >/dev/null 2>&1; then
  unzip -oq bezzlepulse_hostinger_upload.zip -d "$TARGET_DIR"
  rm -f bezzlepulse_hostinger_upload.zip
  echo "ZIP archive extracted successfully into $TARGET_DIR"
else
  echo "Falling back to .tar.gz archive..."
  rm -f bezzlepulse_hostinger_upload.zip
  curl -fsSL -o bezzlepulse_hostinger_upload.tar.gz "https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app/bezzlepulse_hostinger_upload.tar.gz"
  tar -xzf bezzlepulse_hostinger_upload.tar.gz -C "$TARGET_DIR"
  rm -f bezzlepulse_hostinger_upload.tar.gz
  echo "TAR.GZ archive extracted successfully into $TARGET_DIR"
fi

echo "=== BezzlePulse is now ready in $TARGET_DIR ==="
