# VS Code Integrated Terminal - Node.js Not Detected

## Problem
When running `node -v` in VS Code's integrated terminal, you get "command not found" but it works in Windows Terminal.

## Solutions

### Solution 1: Quick Fix - Use Command Prompt (Recommended for Now)
```powershell
# Open VS Code's integrated terminal menu
# Click the dropdown arrow next to the terminal
# Select "Command Prompt" instead of "PowerShell"
```

This usually resolves the issue immediately since Command Prompt properly inherits Windows PATH.

---

### Solution 2: Configure PowerShell in VS Code

Add this to your VS Code `settings.json`:

```json
{
  "terminal.integrated.defaultProfile.windows": "PowerShell",
  "terminal.integrated.profiles.windows": {
    "PowerShell": {
      "path": "pwsh.exe",
      "args": ["-NoExit", "-Command", "&{$profile}"],
      "icon": "terminal-powershell"
    },
    "Command Prompt": {
      "path": "cmd.exe",
      "icon": "terminal-cmd"
    }
  }
}
```

Then restart VS Code.

---

### Solution 3: Check Node.js PATH

**In Windows Terminal (PowerShell):**
```powershell
$env:PATH -split ';' | Select-String 'nodejs|npm'
```

**In VS Code Terminal:**
```powershell
$env:PATH -split ';' | Select-String 'nodejs|npm'
```

If missing in VS Code but present in Windows Terminal, see Solution 4.

---

### Solution 4: Set Node.js PATH in VS Code Profile

1. Find your PowerShell profile location:
```powershell
$PROFILE
```

2. Edit the profile:
```powershell
notepad $PROFILE
```

3. Add Node.js to PATH:
```powershell
$env:PATH = "C:\Program Files\nodejs;$env:PATH"
```

4. Save and restart VS Code.

---

### Solution 5: Reload VS Code

Sometimes the terminal hasn't loaded the environment properly:

1. **Close the terminal** in VS Code (trash icon)
2. **Close the terminal panel** (X icon)
3. **Press Ctrl+j** to reopen terminal
4. Try `node -v` again

---

### Solution 6: Verify Node.js Installation

Check if Node.js is properly installed:

```powershell
# In Windows Terminal (should work)
node -v
npm -v

# Check installation location
where node

# Check if Windows can find it
Get-Command node
```

If `where node` shows nothing, Node.js may not be in PATH or not installed.

---

### Solution 7: Reinstall Node.js (If Nothing Works)

1. Download from https://nodejs.org/ (LTS version recommended)
2. Run the installer
3. **Important**: Check "Add to PATH" during installation
4. Restart VS Code
5. Test: `node -v`

---

## 🔍 How to Choose Terminal in VS Code

### Via Dropdown
Click the dropdown arrow next to the terminal name and select **Command Prompt** or **PowerShell**.

### Via Settings.json
Add to `.vscode/settings.json`:
```json
{
  "terminal.integrated.defaultProfile.windows": "Command Prompt"
}
```

### For Limi Project Specifically
Create `.vscode/settings.json` in the Limi folder:
```json
{
  "terminal.integrated.defaultProfile.windows": "Command Prompt",
  "terminal.integrated.env.windows": {
    "NODE_PATH": "C:\\Program Files\\nodejs"
  }
}
```

---

## ✅ Verification

After applying a solution, verify Node.js works:

```powershell
# Should show version number (e.g., v18.0.0)
node -v

# Should show npm version
npm -v

# Should show Node.js installation path
which node
# or
where node
```

---

## 🎯 Recommended Setup for Limi

For the best development experience with Limi:

1. **Use Command Prompt** as default terminal in VS Code
2. **Run `npm run install:all`** to install all dependencies
3. **Run `npm run dev`** to start all services
4. **Use Windows Terminal** for administrative tasks

---

## 📝 Troubleshooting Steps

If Node.js still doesn't work:

1. ✅ Verify Node.js installation exists: `where node`
2. ✅ Check PATH environment variable: `echo $env:PATH`
3. ✅ Try Command Prompt instead of PowerShell
4. ✅ Close and reopen VS Code completely
5. ✅ Reinstall Node.js with "Add to PATH" checked
6. ✅ Clear npm cache: `npm cache clean --force`

---

## 💡 Alternative: Use Windows Terminal

Instead of VS Code integrated terminal, you can:

1. Open **Windows Terminal**
2. Navigate to Limi folder: `cd "C:\Users\[YourName]\OneDrive\-. Aesthetic coding\Limi"`
3. Run commands there: `npm run dev`

Windows Terminal usually handles PATH correctly for Node.js.

---

## 🆘 Still Not Working?

1. Open an issue: https://github.com/limi/limi/issues
2. Include: OS version, Node.js version, VS Code version, error message
3. Email: support@limi.app
