# Build Scripts for Limi Installers

This directory contains scripts to build native installers for all platforms.

## 📦 Available Scripts

### Windows
```bash
# Build Windows installer (NSIS + Portable)
scripts\build-windows.bat
```

Output: 
- `Limi-[VERSION]-Setup.exe` - Standard installer
- `Limi-[VERSION]-portable.exe` - Portable executable

### macOS
```bash
# Build macOS installers (Intel, Apple Silicon, Universal)
bash scripts/build-macos.sh
```

Output:
- `Limi-[VERSION]-intel.dmg` - For Intel Macs
- `Limi-[VERSION]-arm64.dmg` - For M1/M2/M3 Macs
- `Limi-[VERSION]-universal.dmg` - Universal binary

### Linux
```bash
# Build Linux installers (AppImage, DEB, RPM)
bash scripts/build-linux.sh
```

Output:
- `limi-[VERSION].AppImage` - Generic AppImage
- `limi_[VERSION]_amd64.deb` - Debian/Ubuntu package
- `limi-[VERSION]-1.amd64.rpm` - Fedora/RHEL package

### All Platforms (Auto-detect)
```bash
# Build for current platform
bash scripts/build-all.sh
```

---

## 🚀 Quick Build Examples

### On Windows
```bash
# Open PowerShell or Command Prompt
cd \path\to\limi
scripts\build-windows.bat
```

### On macOS
```bash
# Terminal
cd /path/to/limi
bash scripts/build-macos.sh
```

### On Linux
```bash
# Terminal
cd /path/to/limi
bash scripts/build-linux.sh
```

---

## 📋 Prerequisites for Building

### Windows
- Node.js 16+
- Visual Studio Build Tools (for native modules)
- NSIS (for EXE installer)

Install NSIS:
```powershell
# Using Chocolatey
choco install nsis

# Or download from https://nsis.sourceforge.io/
```

### macOS
- Node.js 16+
- Xcode Command Line Tools
- Apple Developer Account (for notarization)

Install Xcode CLI:
```bash
xcode-select --install
```

### Linux
- Node.js 16+
- fakeroot (for DEB)
- rpm-build (for RPM)

Install dependencies:
```bash
# Debian/Ubuntu
sudo apt install fakeroot rpm rpm-build

# Fedora
sudo dnf install rpm-build

# Arch
sudo pacman -S fakeroot rpm-tools
```

---

## 📁 Output Structure

All built installers are saved to:
```
limi/
└── build/
    ├── windows/
    │   ├── Limi-1.0.0-Setup.exe
    │   └── Limi-1.0.0-portable.exe
    ├── macos/
    │   ├── Limi-1.0.0-intel.dmg
    │   ├── Limi-1.0.0-arm64.dmg
    │   └── Limi-1.0.0-universal.dmg
    └── linux/
        ├── limi-1.0.0.AppImage
        ├── limi_1.0.0_amd64.deb
        └── limi-1.0.0-1.amd64.rpm
```

---

## 🔧 Configuration

### Build Configuration
Edit `client/electron/package.json` `build` section to customize:

```json
{
  "build": {
    "appId": "com.limi.app",
    "productName": "Limi",
    "win": {
      "target": ["nsis", "portable"]
    },
    "mac": {
      "target": ["dmg"],
      "category": "public.app-category.utilities"
    },
    "linux": {
      "target": ["AppImage", "deb", "rpm"]
    }
  }
}
```

### Version Updates
Update version in:
1. `client/electron/package.json` - `"version"`
2. `backend/package.json` - `"version"`
3. `frontend/package.json` - `"version"`
4. `package.json` (root) - `"version"`

---

## 🐛 Troubleshooting

### Build fails on Windows
```bash
# Install build tools
npm install --global windows-build-tools

# Or install Xcode Build Tools separately
```

### Build fails on macOS
```bash
# Update Xcode
xcode-select --install

# Clear cache
rm -rf ~/Library/Caches/electron-builder
```

### Build fails on Linux
```bash
# Install missing dependencies
sudo apt install libxss1 libgconf-2-4 libappindicator1

# For RPM builds
sudo dnf install rpm-build
```

### "Command not found" errors
Make sure scripts are executable:
```bash
chmod +x scripts/build-*.sh
chmod +x scripts/build-*.bat
```

---

## 📝 Release Process

1. Update version numbers in all package.json files
2. Update CHANGELOG.md with release notes
3. Commit version bump
4. Create git tag: `git tag v1.0.0`
5. Run appropriate build script
6. Upload installers to GitHub Releases
7. Create release notes
8. Publish release

---

## 🔐 Code Signing

For production releases, sign your installers:

### Windows
```bash
# Using SignTool
signtool sign /f certificate.pfx /p password /t http://timestamp.server.com Limi-Setup.exe
```

### macOS
```bash
# Sign with Apple Developer Certificate
codesign -s "Developer ID Application" dist/Limi.app
```

### Linux
```bash
# Sign with GPG
gpg --detach-sign limi_1.0.0_amd64.deb
```

---

## 📚 More Information

- [Electron Builder Docs](https://www.electron.build/)
- [NSIS Documentation](https://nsis.sourceforge.io/Docs/)
- [macOS Notarization](https://developer.apple.com/documentation/notaryservice)
- [DEB Package Format](https://wiki.debian.org/DebianPackageFormat)

---

## 💬 Need Help?

- Check [NATIVE_INSTALLERS.md](../NATIVE_INSTALLERS.md) for installation instructions
- See [docs/INSTALLATION.md](../docs/INSTALLATION.md) for setup help
- Open GitHub issue: https://github.com/limi/limi/issues
- Email: support@limi.app
