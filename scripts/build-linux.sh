#!/bin/bash
# Build script for Linux installers (DEB, RPM, AppImage)
# Run from project root: bash scripts/build-linux.sh

set -e

VERSION="1.0.0"
ARCH="amd64"
APP_NAME="limi"
BUILD_DIR="./build/linux"

echo "🐧 Building Linux installers for Limi v${VERSION}..."

# Create build directory
mkdir -p "$BUILD_DIR"

# 1. Build AppImage
echo "📦 Building AppImage..."
cd client/electron
npm run build -- --linux AppImage --publish never
cp out/Limi-${VERSION}.AppImage "../${BUILD_DIR}/limi-${VERSION}.AppImage"
chmod +x "../${BUILD_DIR}/limi-${VERSION}.AppImage"

# 2. Build DEB package
echo "📦 Building DEB package..."
npm run build -- --linux deb --publish never
cp out/Limi-${VERSION}_${ARCH}.deb "../${BUILD_DIR}/limi_${VERSION}_${ARCH}.deb"

# 3. Build RPM package
echo "📦 Building RPM package..."
npm run build -- --linux rpm --publish never
cp out/Limi-${VERSION}.${ARCH}.rpm "../${BUILD_DIR}/limi-${VERSION}-1.${ARCH}.rpm"

cd ../..

echo ""
echo "✅ Linux installers built successfully!"
echo ""
echo "Output files:"
ls -lh "$BUILD_DIR"
echo ""
echo "📥 Installation instructions:"
echo "  DEB: sudo dpkg -i ${BUILD_DIR}/limi_${VERSION}_${ARCH}.deb"
echo "  RPM: sudo rpm -i ${BUILD_DIR}/limi-${VERSION}-1.${ARCH}.rpm"
echo "  AppImage: ./${BUILD_DIR}/limi-${VERSION}.AppImage"
