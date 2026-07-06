# Developer Quick Reference

## 🖥️ VS Code Setup

### Node.js Not Detected in Integrated Terminal?

**Quick Fix**: Use Command Prompt instead of PowerShell
1. Click the dropdown in the VS Code terminal
2. Select **"Command Prompt"**
3. Try `node -v` again

**Full Solution**: See [docs/VS_CODE_TERMINAL_SETUP.md](docs/VS_CODE_TERMINAL_SETUP.md)

---

## 🚀 Common Commands

### Development

```bash
# Install dependencies
npm install && npm run install:all

# Start all servers (Dev mode)
npm run dev

# Start with Docker
docker-compose up -d

# Stop Docker services
docker-compose down
```

### Backend Only

```bash
cd backend

# Start backend
npm run dev

# Build backend
npm run build

# Run migrations
npm run db:migrate

# Run tests
npm run test

# Lint code
npm run lint
```

### Frontend Only

```bash
cd frontend

# Start frontend (port 3001)
npm run dev

# Build frontend
npm run build

# Preview build
npm run preview

# Lint code
npm run lint
```

### Client (Electron)

```bash
cd client/electron

# Start dev
npm run dev

# Build installers
npm run build

# Build for Windows only
npm run build:win

# Build for macOS only
npm run build:mac

# Build for Linux only
npm run build:linux

# Build for all platforms
npm run build:all
```

---

## 🏗️ Build Installers

### Windows
```bash
bash scripts/build-windows.bat
# Output: build/windows/*.exe
```

### macOS
```bash
bash scripts/build-macos.sh
# Output: build/macos/*.dmg
```

### Linux
```bash
bash scripts/build-linux.sh
# Output: build/linux/*.deb, *.rpm, *.AppImage
```

### All Platforms
```bash
bash scripts/build-all.sh
# Output: build/*/
```

---

## 🗄️ Database

```bash
# Migrate database
npm run db:migrate

# Reset database
npm run db:migrate:reset

# Seed database
npm run db:seed

# Check database status
psql -U postgres -d limi_dev -c "\dt"
```

---

## 🔗 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3001 | Guardian Portal |
| Backend | http://localhost:3000 | API Server |
| Health Check | http://localhost:3000/api/health | API Status |
| PostgreSQL | localhost:5432 | Database |
| Electron | Native | Client App |

---

## 📝 Environment Variables

```bash
# Copy template
cp .env.example .env

# Important variables
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_NAME=limi_dev
EMAIL_SERVICE=gmail
JWT_SECRET=your_secret_key
```

See `.env.example` for all variables.

---

## 🐛 Common Issues

### Issue: Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Or change port in .env
PORT=3001 npm run dev
```

### Issue: Node.js Not Found in Terminal
See [docs/VS_CODE_TERMINAL_SETUP.md](docs/VS_CODE_TERMINAL_SETUP.md)

### Issue: Database Connection Error
```bash
# Verify PostgreSQL is running
psql -U postgres

# Check .env database settings
# Run migrations
npm run db:migrate
```

### Issue: Email Not Sending
1. Check EMAIL credentials in `.env`
2. For Gmail: Use app-specific password
3. Test with Mailtrap (free account)

### Issue: Electron Won't Start
```bash
# Clear cache
rm -rf node_modules/.cache

# Reinstall
rm -rf node_modules
npm install
```

---

## 📊 Project Structure

```
limi/
├── backend/           # API server (port 3000)
├── frontend/          # React portal (port 3001)
├── client/
│   └── electron/      # Cross-platform app
├── shared/            # Shared libraries
├── docs/              # Documentation
├── scripts/           # Build scripts
└── build/             # Build output (after building)
```

---

## 🧪 Testing

```bash
# Run all tests
npm run test

# Watch mode
npm run test -- --watch

# Coverage report
npm run test:coverage
```

---

## 📦 Dependencies

### Backend
- Express.js - Web framework
- Sequelize - ORM
- PostgreSQL - Database
- Nodemailer - Email service
- JWT - Authentication

### Frontend
- React 18 - UI framework
- Vite - Build tool
- Zustand - State management
- Tailwind CSS - Styling

### Client
- Electron - Desktop app framework
- TypeScript - Type safety

---

## 🔐 Security Checklist

- [ ] `.env` file is in `.gitignore`
- [ ] No secrets in code or commits
- [ ] HTTPS enabled in production
- [ ] Database password is strong
- [ ] JWT secret is unique and long
- [ ] Email credentials are app-specific

---

## 📚 Documentation Links

- [README.md](README.md) - Project overview
- [QUICKSTART.md](QUICKSTART.md) - 60-second setup
- [NATIVE_INSTALLERS.md](NATIVE_INSTALLERS.md) - Installation by platform
- [docs/API.md](docs/API.md) - API reference
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) - System design
- [docs/VS_CODE_TERMINAL_SETUP.md](docs/VS_CODE_TERMINAL_SETUP.md) - Terminal issues
- [docs/DATABASE.md](docs/DATABASE.md) - Database schema
- [ROADMAP.md](ROADMAP.md) - Future features
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guide

---

## 🆘 Getting Help

- **Issues**: [GitHub Issues](https://github.com/limi/limi/issues)
- **Discussions**: [GitHub Discussions](https://github.com/limi/limi/discussions)
- **Email**: support@limi.app
- **Security**: security@limi.app

---

## 🎯 First-Time Setup Checklist

- [ ] Install Node.js 16+
- [ ] Install PostgreSQL 12+
- [ ] Clone repository
- [ ] Run `npm install && npm run install:all`
- [ ] Copy `.env.example` to `.env`
- [ ] Configure database in `.env`
- [ ] Run `npm run db:migrate`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3001
- [ ] Create guardian account

---

**Happy Coding!** 🚀
