# Quick Start Guide

Get Limi up and running in minutes!

## 🎯 For End Users - Install the App

### Download & Install
1. Go to [GitHub Releases](https://github.com/limi/limi/releases/latest)
2. Download the installer for your platform:
   - **Windows**: `Limi-Setup.exe`
   - **macOS**: `Limi.dmg`
   - **Linux**: `.deb` or `.AppImage`
3. Double-click to install
4. Launch the app

See [NATIVE_INSTALLERS.md](NATIVE_INSTALLERS.md) for detailed platform-specific instructions.

---

## 👨‍💻 For Developers - Setup Development Environment

### Prerequisites
- Docker & Docker Compose installed
- Git

### Setup (60 seconds)
```bash
# 1. Clone the repository
git clone <repository-url>
cd limi

# 2. Copy environment file
cp .env.example .env

# 3. Start all services
docker-compose up -d

# 4. Wait for services to start (about 30 seconds)
docker-compose ps
```

### Access the Application
- **Guardian Portal**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **API Health Check**: http://localhost:3000/api/health

---

## 📦 Manual Setup

### Prerequisites
- Node.js 16+ 
- PostgreSQL 12+
- npm or yarn

### Step 1: Backend
```bash
cd backend
npm install
npm run build

# Configure database
cp ../.env.example ../.env
# Edit .env with your database credentials

npm run db:migrate
npm run dev
```

### Step 2: Frontend (New Terminal)
```bash
cd frontend
npm install
npm run dev
```

### Step 3: Electron Client (New Terminal)
```bash
cd client/electron
npm install
npm run dev
```

---

## 🧪 First Test

### 1. Create Guardian Account
```bash
# Open http://localhost:3001
# Sign up with test credentials:
# Email: parent@example.com
# Password: SecurePass123!
# Name: John Parent
```

### 2. Add Child Profile
```bash
# In Portal: Dashboard → + Add Child
# Name: Alice
# Date of Birth: 2012-05-15
# Click Create
```

### 3. Register Device
```bash
# Your device should show in Dashboard
# Device ID will be auto-generated
# Status: Active
```

### 4. Create Block Rule
```bash
# Go to Device Details
# Click + Add Rule
# Type: Website
# Target: youtube.com
# Click Create
```

### 5. Test Block Rule
```bash
# In Electron client, try to access youtube.com
# Should be blocked based on rule
```

---

## 🔧 Configuration

### Email Setup (for uninstall codes)
Edit `.env`:
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=Limi <noreply@limi.app>
```

### JWT Configuration
```env
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRY=7d
```

### Database Configuration
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=limi_dev
DB_USER=postgres
DB_PASSWORD=password
```

---

## 📚 Useful Commands

### Backend
```bash
cd backend

# Development
npm run dev                 # Start with auto-reload

# Production
npm run build              # Compile TypeScript
npm start                  # Run compiled code

# Database
npm run db:migrate         # Run migrations
npm run db:seed            # Add sample data

# Code Quality
npm run lint               # Run ESLint
npm run test               # Run tests
```

### Frontend
```bash
cd frontend

# Development
npm run dev                # Start dev server on :3001

# Production
npm run build              # Build for production
npm run preview            # Preview build locally

# Code Quality
npm run lint               # Run ESLint
npm run test               # Run tests
```

### Client (Electron)
```bash
cd client/electron

# Development
npm run dev                # Start Electron with HMR

# Production
npm run build              # Build installer/DMG/AppImage
npm run electron-dev       # Run Electron only
npm run react-dev          # Run React dev server only
```

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Find what's using port 3000
lsof -i :3000

# Or change PORT in .env
PORT=3001 npm run dev
```

### Database Connection Error
```bash
# Ensure PostgreSQL is running
psql -U postgres

# Check connection string in .env
# Default: postgres://postgres:password@localhost:5432/limi_dev

# Reset database
npm run db:migrate:reset
```

### Email Not Sending
1. Check EMAIL credentials in .env
2. Gmail: Enable "Less secure app access"
3. Gmail 2FA: Use app-specific password
4. Use Mailtrap for testing

### Electron Won't Start
```bash
# Clear Electron cache
rm -rf node_modules/.cache

# Rebuild native modules
npm install --save-dev electron-rebuild
npx electron-rebuild

# Reinstall dependencies
rm -rf node_modules
npm install
```

### CORS Errors
Update CORS_ORIGIN in .env:
```env
CORS_ORIGIN=http://localhost:3001,http://localhost:3000
```

### Node.js Not Detected in VS Code Integrated Terminal
If `node -v` gives "command not found" but works in Windows Terminal:

**Quick Fix:**
1. Click the dropdown arrow in the VS Code terminal
2. Select "Command Prompt" instead of PowerShell
3. Try `node -v` again

**Full Solution:**
See [docs/VS_CODE_TERMINAL_SETUP.md](docs/VS_CODE_TERMINAL_SETUP.md) for detailed troubleshooting steps.

---

## 📖 Next Steps

1. **Read the Documentation**
   - [README.md](README.md) - Overview
   - [docs/API.md](docs/API.md) - API Reference
   - [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) - System Design

2. **Explore the Code**
   - Backend: `backend/src/`
   - Frontend: `frontend/src/`
   - Client: `client/electron/src/`
   - Shared: `shared/src/`

3. **Run Tests**
   ```bash
   npm run test              # All tests
   npm run test -- --watch   # Watch mode
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm run build:electron
   ```

5. **Deploy**
   - See [INSTALLATION.md](docs/INSTALLATION.md) for deployment options
   - Docker: `docker-compose -f docker-compose.prod.yml up`
   - AWS/GCP: Use Terraform or Helm charts

---

## 🆘 Getting Help

- 📖 **Documentation**: See `docs/` folder
- 🐛 **Issues**: Check [GitHub Issues](https://github.com/limi/limi/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/limi/limi/discussions)
- 📧 **Email**: support@limi.app
- 🔒 **Security**: security@limi.app

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Backend running on localhost:3000
- [ ] Frontend running on localhost:3001
- [ ] Electron window opens
- [ ] Can create account in Portal
- [ ] Can view API health check
- [ ] Can see database in PostgreSQL
- [ ] Email service configured
- [ ] Block rules can be created

---

## 🎉 You're Ready!

Congratulations! Limi is now running locally. Start building and customizing!

**Happy Coding!** 🚀
