#!/bin/bash
# Build script for macOS installer (.dmg)
# Run from project root: bash scripts/build-macos.sh

set -e

VERSION="1.0.0"
APP_NAME="Limi"
BUILD_DIR="./build/macos"

echo "🍎 Building macOS installers for ${APP_NAME} v${VERSION}..."

# Create build directory
mkdir -p "$BUILD_DIR"

# Build for macOS
cd client/electron
echo "📦 Building Intel macOS installer..."
npm run build -- --mac dmg --arch x64 --publish never
cp "out/${APP_NAME}-${VERSION}.dmg" "../${BUILD_DIR}/${APP_NAME}-${VERSION}-intel.dmg"

echo "📦 Building Apple Silicon macOS installer..."
npm run build -- --mac dmg --arch arm64 --publish never
cp "out/${APP_NAME}-${VERSION}.dmg" "../${BUILD_DIR}/${APP_NAME}-${VERSION}-arm64.dmg"

# Optional: Create universal binary
echo "📦 Building Universal macOS installer..."
npm run build -- --mac dmg --arch universal --publish never
cp "out/${APP_NAME}-${VERSION}.dmg" "../${BUILD_DIR}/${APP_NAME}-${VERSION}-universal.dmg"

cd ../..

echo ""
echo "✅ macOS installers built successfully!"
echo ""
echo "Output files:"
ls -lh "$BUILD_DIR"
echo ""
echo "📥 Installation instructions:"
echo "  1. Open DMG file"
echo "  2. Drag Limi to Applications folder"
echo "  3. Launch from Applications"
