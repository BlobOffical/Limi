#!/bin/bash
# Universal build script for all platforms
# Run from project root: bash scripts/build-all.sh

set -e

echo "🚀 Building Limi for all platforms..."
echo ""

# Detect OS
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    echo "📢 Detected Linux - Building Linux installers..."
    bash scripts/build-linux.sh
elif [[ "$OSTYPE" == "darwin"* ]]; then
    echo "📢 Detected macOS - Building macOS installers..."
    bash scripts/build-macos.sh
elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]] || [[ "$OSTYPE" == "win32" ]]; then
    echo "📢 Detected Windows - Building Windows installer..."
    bash scripts/build-windows.sh
else
    echo "❌ Unknown OS type: $OSTYPE"
    echo "Supported: Linux, macOS, Windows"
    exit 1
fi

echo ""
echo "✅ Build complete!"
echo "📦 Installers are in ./build/ directory"
