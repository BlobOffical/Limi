# Installation Methods

Limi supports three installation approaches. Choose the one that best fits your needs.

## 📊 Comparison Table

| Method | Best For | Ease | Platform | Time |
|--------|----------|------|----------|------|
| **Native Installers** | End Users | ⭐⭐⭐⭐⭐ | Windows, macOS, Linux | 2 min |
| **Docker** | Developers / Testing | ⭐⭐⭐⭐ | Windows, macOS, Linux | 5 min |
| **Manual Setup** | Development / Customization | ⭐⭐⭐ | Windows, macOS, Linux | 15 min |

---

## 🎯 Native Installers (RECOMMENDED FOR END USERS)

**For people who just want to use Limi**

### What You Get
- Single-click installation
- Desktop shortcut
- Auto-updates
- Uninstall via Control Panel
- No command line needed

### Installation Time
2 minutes

### How To Install

**Windows:**
1. Download `Limi-Setup.exe`
2. Double-click
3. Follow wizard
4. Done!

**macOS:**
1. Download `Limi.dmg`
2. Open DMG
3. Drag to Applications
4. Done!

**Linux:**
1. Download `.deb` / `.AppImage` / `.rpm`
2. Double-click or use package manager
3. Done!

### Learn More
👉 [NATIVE_INSTALLERS.md](NATIVE_INSTALLERS.md)

---

## 🐳 Docker Installation (RECOMMENDED FOR TESTING)

**For quick testing on your machine**

### What You Get
- Full backend + frontend + database
- No manual configuration
- Isolated environment
- One command to start/stop
- All services in containers

### Installation Time
5 minutes

### How To Install

```bash
# 1. Clone repo
git clone https://github.com/limi/limi.git
cd limi

# 2. Configure environment (optional)
cp .env.example .env

# 3. Start
docker-compose up -d

# 4. Access
# Frontend: http://localhost:3001
# API: http://localhost:3000
```

### Verify It Works
```bash
# Check services
docker-compose ps

# View logs
docker-compose logs -f
```

### Stop Services
```bash
docker-compose down
```

### Learn More
👉 See [docs/INSTALLATION.md](docs/INSTALLATION.md#-docker-setup-alternative) - Docker Setup section

---

## 👨‍💻 Manual Development Setup

**For developers who want full control and customization**

### What You Get
- Complete source code
- Full development environment
- Can modify and extend
- Hot reload for development
- Better performance than Docker

### Installation Time
15 minutes

### Prerequisites
- Node.js 16+ ([Download](https://nodejs.org/))
- PostgreSQL 12+ ([Download](https://www.postgresql.org/))
- Git ([Download](https://git-scm.com/))

### How To Install

```bash
# 1. Clone repository
git clone https://github.com/limi/limi.git
cd limi

# 2. Install all dependencies
npm install && npm run install:all

# 3. Configure environment
cp .env.example .env
# Edit .env with your database credentials

# 4. Setup database
npm run db:migrate

# 5. Start all servers
npm run dev
```

### Verify It Works
```bash
# Check each service:
curl http://localhost:3000/api/health
curl http://localhost:3001
```

### Access Services
- Frontend: http://localhost:3001
- API: http://localhost:3000
- Electron Client: Starts automatically

### Learn More
👉 [QUICKSTART.md](QUICKSTART.md) - Detailed first test guide

---

## 🆘 Troubleshooting by Method

### Native Installers
- **Won't launch**: Check Control Panel → Programs → Programs and Features
- **Installation failed**: Download installer again, run as Administrator
- **Can't uninstall**: Use Settings → Apps → Apps & Features

👉 [NATIVE_INSTALLERS.md - Troubleshooting](NATIVE_INSTALLERS.md#-troubleshooting)

### Docker
- **Port already in use**: Change ports in docker-compose.yml
- **Container won't start**: Check Docker logs: `docker-compose logs`
- **Database issues**: Reset: `docker-compose down && docker-compose up -d`

### Manual Setup
- **Node.js command not found**: See [docs/VS_CODE_TERMINAL_SETUP.md](docs/VS_CODE_TERMINAL_SETUP.md)
- **PostgreSQL connection error**: Ensure PostgreSQL is running
- **Port conflicts**: Change PORT in .env file

---

## 📱 Platform-Specific Notes

### Windows
- **Recommended**: Native installer (easiest)
- **Alternative**: Docker or Manual
- **Terminal Issue?**: See [docs/VS_CODE_TERMINAL_SETUP.md](docs/VS_CODE_TERMINAL_SETUP.md)

### macOS
- **Recommended**: Native installer
- **Alternative**: Docker or Manual
- **First Launch**: Gatekeeper may prompt - click "Open Anyway"

### Linux
- **Recommended**: Native installer (.deb or .rpm)
- **Alternative**: AppImage or Docker
- **Permissions**: May need `sudo` for system-wide installation

---

## 🔄 Switching Installation Methods

### From Native Installer to Development
1. Uninstall Limi app (Control Panel / Applications)
2. Install Node.js
3. Install PostgreSQL
4. Follow Manual Development Setup above

### From Docker to Manual Development
1. Stop Docker: `docker-compose down`
2. Install Node.js and PostgreSQL locally
3. Export database if needed
4. Follow Manual Development Setup above

### From Manual to Docker
1. Stop services: `npm run dev` → Ctrl+C
2. Install Docker
3. Run: `docker-compose up -d`

---

## 🚀 Next Steps

### After Installing with Native Installer
1. Launch Limi
2. Create guardian account
3. Add child profile
4. Register device
5. Start managing screen time

👉 Read [NATIVE_INSTALLERS.md](NATIVE_INSTALLERS.md)

### After Installing with Docker
1. Open http://localhost:3001
2. Create guardian account
3. Explore API at http://localhost:3000/api/health
4. Review logs: `docker-compose logs`

👉 Read [QUICKSTART.md](QUICKSTART.md)

### After Manual Installation
1. Access http://localhost:3001
2. Create test account
3. Run first tests
4. Build for your platform

👉 Read [QUICKSTART.md](QUICKSTART.md) and [DEVELOPER_QUICK_REFERENCE.md](DEVELOPER_QUICK_REFERENCE.md)

---

## 📊 System Requirements

### Native Installer
- Windows 10+ / macOS 10.13+ / Ubuntu 18.04+
- 100 MB disk space
- 512 MB RAM

### Docker
- Docker Desktop installed
- 2 GB free disk space
- 1 GB RAM

### Manual Development
- Node.js 16+
- PostgreSQL 12+
- 1 GB free disk space
- 2 GB RAM

---

## 📚 Documentation Map

```
Installation Decision
    ├─ Want simplest setup?
    │  └─ → NATIVE_INSTALLERS.md ✅
    │
    ├─ Want quick test/evaluation?
    │  └─ → Docker section in INSTALLATION.md ✅
    │
    └─ Want to develop/customize?
       ├─ → QUICKSTART.md (first run)
       ├─ → DEVELOPER_QUICK_REFERENCE.md (commands)
       ├─ → docs/VS_CODE_TERMINAL_SETUP.md (terminal issues)
       └─ → docs/ARCHITECTURE.md (system design)
```

---

## 🆘 Still Having Issues?

1. **Check troubleshooting** for your installation method above
2. **Read relevant guide**: Native, Docker, or Manual
3. **Search documentation**: Use Ctrl+F in docs
4. **Check FAQ**: Common questions in [QUICKSTART.md](QUICKSTART.md#-troubleshooting)
5. **Open issue**: [GitHub Issues](https://github.com/limi/limi/issues)
6. **Email support**: support@limi.app

---

## 🎯 Recommended Path by Use Case

| Use Case | Recommended | Command |
|----------|-------------|---------|
| **Test the app** | Native Installer | Download and run `.exe` / `.dmg` |
| **Quick demo** | Docker | `docker-compose up -d` |
| **Start development** | Manual | `npm install && npm run dev` |
| **Build custom version** | Manual | Code → `npm run build` |
| **Deploy to production** | Docker | See deployment guide |

---

**Choose the option that's right for you and get started! 🚀**
