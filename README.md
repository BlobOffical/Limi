# Limi - Parental Control & Time Limiter

**Limi** is a comprehensive digital wellness application designed for parents to manage their children's screen time and app usage. It works seamlessly across **Windows**, **macOS**, and **Linux** platforms.

## 🎯 Key Features

- ✅ **Guardian Portal**: Web-based dashboard for parents to manage everything
- ✅ **Email-Protected Uninstall**: One-time 7-digit code authorization required for uninstalling on child device
- ✅ **Website Blocking**: Block specific websites or categories
- ✅ **App Blocking**: Prevent access to specific applications
- ✅ **Time-Based Controls**: 
  - Block content after specific periods
  - Daily usage limits
  - Schedule block hours (e.g., school hours, bedtime)
- ✅ **Multi-Device Management**: Manage multiple child devices from one parent account
- ✅ **Real-Time Monitoring**: Activity logs and usage tracking
- ✅ **Cross-Platform Support**: Windows, macOS, and Linux

## 📁 Project Structure

```
limi/
├── backend/              # Node.js/Express API server
├── frontend/             # React guardian dashboard
├── client/
│   └── electron/         # Electron app for Windows/macOS/Linux
├── shared/               # Shared utilities and types
├── docs/                 # Documentation
└── package.json          # Root package.json
```

## 🚀 Getting Started

### For End Users: Install from Native Installer
Download the installer for your platform from the [latest release](https://github.com/limi/limi/releases/latest):
- **Windows**: `Limi-Setup.exe`
- **macOS**: `Limi.dmg` (Intel & Apple Silicon)
- **Linux**: `.deb` (Debian/Ubuntu) | `.rpm` (Fedora/RHEL) | `.AppImage` (Generic)

📖 See [NATIVE_INSTALLERS.md](NATIVE_INSTALLERS.md) for detailed installation instructions for each platform.

**Can't decide?** See [INSTALLATION_METHODS.md](INSTALLATION_METHODS.md) to compare all options.

### For Developers: Setup Development Environment

#### Prerequisites
- Node.js 16+ and npm
- PostgreSQL 12+
- Git

#### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/BlobOffical/Limi.git
   cd limi
   ```

2. **Install dependencies**
   ```bash
   npm install
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Initialize database**
   ```bash
   npm run db:migrate
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

   Or use Docker:
   ```bash
   docker-compose up -d
   ```

6. **Access development environment**
   - Portal: http://localhost:3001
   - API: http://localhost:3000
   - Health Check: http://localhost:3000/api/health

#### Troubleshooting
- **Node.js not detected in VS Code terminal?** See [docs/VS_CODE_TERMINAL_SETUP.md](docs/VS_CODE_TERMINAL_SETUP.md)
- **More help?** Check [QUICKSTART.md](QUICKSTART.md) for detailed steps

## 🏗️ Architecture Overview

### Backend
- REST API built with Express.js
- JWT-based authentication
- Email service for one-time codes
- Database: PostgreSQL with Sequelize ORM

### Frontend
- React with TypeScript
- Responsive dashboard
- Real-time updates via WebSocket

### Client
- Electron application for Windows/macOS
- Python/native solution for Linux
- System-level process monitoring
- Network traffic monitoring for website blocking

## 📧 Email Authentication Flow

1. Guardian initiates uninstall request on child device
2. Backend generates random 7-digit code
3. Email sent to parent with authorization code
4. Parent enters code in device prompt
5. Uninstall authorization verified and executed

## 🗄️ Database Schema

Key tables:
- `users` - Guardian accounts
- `children` - Child profiles
- `devices` - Client devices
- `block_rules` - Website/app blocking rules
- `usage_logs` - Activity tracking
- `uninstall_requests` - Uninstall authorization requests

## 📝 API Documentation

See [backend/docs/API.md](backend/docs/API.md) for complete API reference.

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🔒 Security & Privacy

- All data transmitted via HTTPS/TLS
- End-to-end encryption for sensitive data
- No personal data stored without consent
- Privacy-first design philosophy

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Note**: This application is designed with child safety and digital wellness in mind. Always follow local laws and regulations regarding parental monitoring applications.
