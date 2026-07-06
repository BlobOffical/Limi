# Native Platform Installers

Limi uses native platform installers for easy installation across all operating systems. This is the recommended installation method.

## 🪟 Windows Installation

### Download & Install
1. Download `Limi-1.0.0-Setup.exe` from [releases](https://github.com/limi/limi/releases)
2. Double-click the installer
3. Follow the installation wizard
4. Limi will launch automatically

### System Requirements
- Windows 10 or later (64-bit)
- 100 MB free disk space
- .NET Framework 4.5+ (usually pre-installed)

### Installation Location
- Default: `C:\Program Files\Limi\`
- Shortcuts created in Start Menu
- Registry entries for auto-start

### Uninstallation
1. Open **Control Panel** → **Programs** → **Programs and Features**
2. Find "Limi" in the list
3. Click **Uninstall**
4. Follow the uninstaller prompts

---

## 🍎 macOS Installation

### Download & Install
1. Download `Limi-1.0.0.dmg` from [releases](https://github.com/limi/limi/releases)
2. Open the DMG file
3. Drag "Limi" to Applications folder
4. Open Applications → Limi to launch

### System Requirements
- macOS 10.13 (High Sierra) or later
- Intel or Apple Silicon (M1/M2/M3)
- 100 MB free disk space

### Installation Location
- `/Applications/Limi.app`
- Launchpad shortcut created

### Uninstallation
1. Open **Applications** folder
2. Right-click **Limi.app**
3. Select **Move to Trash**
4. Empty Trash

### M1/M2/M3 Apple Silicon Support
Limi includes universal binary support for both Intel and Apple Silicon architectures. Native performance on all Macs.

### Notarization & Gatekeeper
Limi is code-signed and notarized by Apple. You may be prompted to allow Limi in Security settings on first launch:
1. Open **System Preferences** → **Security & Privacy**
2. Click **Open Anyway**
3. Confirm by clicking **Open**

---

## 🐧 Linux Installation

### Debian/Ubuntu

#### Using APT Package Manager (Recommended)
```bash
# Add Limi repository
sudo add-apt-repository ppa:limi/stable

# Update package list
sudo apt update

# Install Limi
sudo apt install limi

# Launch Limi
limi
```

#### Manual .DEB Installation
```bash
# Download the package
wget https://github.com/limi/limi/releases/download/v1.0.0/limi_1.0.0_amd64.deb

# Install
sudo dpkg -i limi_1.0.0_amd64.deb

# Install dependencies if needed
sudo apt install -f

# Launch
limi
```

### Red Hat/Fedora/CentOS

#### Using DNF
```bash
# Add repository
sudo dnf copr enable limi/stable

# Install Limi
sudo dnf install limi

# Launch
limi
```

#### Manual .RPM Installation
```bash
# Download
wget https://github.com/limi/limi/releases/download/v1.0.0/limi-1.0.0-1.x86_64.rpm

# Install
sudo rpm -i limi-1.0.0-1.x86_64.rpm

# Launch
limi
```

### Arch Linux
```bash
# From AUR
yay -S limi

# Launch
limi
```

### Generic Linux (AppImage)
```bash
# Download
wget https://github.com/limi/limi/releases/download/v1.0.0/limi-1.0.0.AppImage

# Make executable
chmod +x limi-1.0.0.AppImage

# Run
./limi-1.0.0.AppImage
```

### System Requirements
- Ubuntu 18.04+ / Debian 10+ / Fedora 32+ / Arch Linux (recent)
- 100 MB free disk space
- libxss1, libgconf-2-4, libappindicator1 (usually pre-installed)

### Installation Location
- **DEB**: `/opt/limi/` and `/usr/bin/limi`
- **RPM**: `/opt/limi/` and `/usr/bin/limi`
- **AppImage**: Anywhere (portable)

### Uninstallation

**Debian/Ubuntu:**
```bash
sudo apt remove limi
```

**Fedora/RHEL:**
```bash
sudo dnf remove limi
```

**Arch:**
```bash
sudo pacman -R limi
```

**AppImage:**
```bash
rm ./limi-1.0.0.AppImage
```

---

## 📦 Installation Verification

After installation, verify Limi is working:

### Windows
```powershell
# Check if Limi is installed
Get-Command limi

# Or check program folder
dir "C:\Program Files\Limi"
```

### macOS
```bash
# Check if installed
ls -la /Applications/Limi.app

# Launch from terminal
open /Applications/Limi.app
```

### Linux
```bash
# Check installation
which limi
limi --version

# Check service status
systemctl status limi  # if installed as service
```

---

## 🔄 Updating Limi

### Windows
- Updates are checked automatically
- You'll be notified when updates are available
- Click **Install Now** to update
- Auto-restart required

### macOS
- Open Limi app
- Go to **Limi** → **Check for Updates**
- Click **Update Now** if available
- App will restart

### Linux
```bash
# Debian/Ubuntu
sudo apt update && sudo apt upgrade limi

# Fedora
sudo dnf upgrade limi

# Arch
yay -Syu limi
```

---

## 🆘 Troubleshooting

### "Limi won't launch" (Windows)
1. Check Windows Defender hasn't blocked it
2. Run as Administrator
3. Reinstall the application
4. Check `C:\Users\[User]\AppData\Local\Limi\logs.txt` for errors

### "Cannot open Limi" (macOS)
1. Go to **System Preferences** → **Security & Privacy**
2. Click **Open Anyway** next to Limi
3. If still blocked, run: `sudo xattr -rd com.apple.quarantine /Applications/Limi.app`

### "Permission denied" (Linux)
```bash
# Fix permissions
sudo dpkg --configure -a
sudo apt --fix-broken install

# Or reinstall
sudo apt remove limi && sudo apt install limi
```

### "Limi is already running"
- Only one instance can run at a time
- Check system tray / background processes
- Kill existing process and try again

### "Missing dependencies" (Linux)
```bash
# Install missing libraries
sudo apt install libxss1 libgconf-2-4 libappindicator1

# Or use fix-broken
sudo apt --fix-broken install
```

---

## 🔧 Advanced Configuration

### Custom Installation Directory (Windows)
During installation wizard, choose **Custom** installation and select a different drive/folder.

### Portable Installation (Linux AppImage)
```bash
# Make portable
mkdir ~/limi-portable
cp limi-1.0.0.AppImage ~/limi-portable/
chmod +x ~/limi-portable/limi-1.0.0.AppImage

# Run from anywhere
~/limi-portable/limi-1.0.0.AppImage
```

### System Service (Linux)
```bash
# Enable auto-start on boot (if installed via apt)
sudo systemctl enable limi
sudo systemctl start limi
```

### Silent Installation (Windows)
```powershell
# For automated deployments
.\Limi-1.0.0-Setup.exe /S /D=C:\Program Files\Limi
```

---

## 📥 Download Links

Latest release: https://github.com/limi/limi/releases/latest

### Direct Downloads
- **Windows 64-bit**: `Limi-1.0.0-Setup.exe`
- **Windows Portable**: `Limi-1.0.0-portable.exe`
- **macOS Intel**: `Limi-1.0.0-intel.dmg`
- **macOS Apple Silicon**: `Limi-1.0.0-arm64.dmg`
- **Linux AppImage**: `limi-1.0.0.AppImage`
- **Linux DEB**: `limi_1.0.0_amd64.deb`
- **Linux RPM**: `limi-1.0.0-1.x86_64.rpm`

---

## 📊 System Requirements Summary

| Platform | Minimum | Recommended |
|----------|---------|-------------|
| Windows | Win 10 (64-bit) | Win 11 |
| macOS | 10.13+ | Latest (M3 compatible) |
| Linux | Ubuntu 18.04+ | Ubuntu 22.04+ |
| Disk Space | 100 MB | 500 MB |
| RAM | 256 MB | 2 GB |

---

## 🔐 Security Notes

### Code Signing
- All installers are digitally signed
- Verify signatures: `signtool verify /pa Limi-1.0.0-Setup.exe`

### Permissions
- Windows: May require admin to install system-level features
- macOS: Requires Gatekeeper approval
- Linux: May require sudo for system-wide installation

### Telemetry & Privacy
- Limi collects minimal telemetry for crash reporting
- No personal data is sent without consent
- See [SECURITY.md](SECURITY.md) for details

---

## 🐛 Reporting Issues

Found a problem with installation?
1. Check [Troubleshooting](#troubleshooting) section
2. Search [existing issues](https://github.com/limi/limi/issues)
3. Report with: OS version, Limi version, error message
4. Email: support@limi.app

---

## 📚 Getting Started After Installation

After successfully installing Limi:
1. Launch the application
2. Create a guardian account
3. Add your child profiles
4. Register devices
5. Start managing screen time

See [QUICKSTART.md](QUICKSTART.md) for detailed setup guide.

---

**Happy installing! 🚀**
