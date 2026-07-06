# Installation Guide

## 🎯 Quick Installation (Recommended)

### For End Users
Download and install the native installer for your platform:
- **Windows**: Download `Limi-Setup.exe`
- **macOS**: Download `Limi.dmg`
- **Linux**: Install via package manager or AppImage

See [NATIVE_INSTALLERS.md](../NATIVE_INSTALLERS.md) for detailed platform-specific instructions.

---

## 👨‍💻 Developer Installation

### Prerequisites

- Node.js 16.x or higher
- npm or yarn
- PostgreSQL 12 or higher
- Git

### Quick Start (Recommended)

```bash
# 1. Clone repository
git clone <repository-url>
cd limi

# 2. Install all dependencies
npm install && npm run install:all

# 3. Configure environment
cp .env.example .env
# Edit .env with your settings

# 4. Start development servers
npm run dev
```

Access:
- Portal: http://localhost:3001
- API: http://localhost:3000
- API Health: http://localhost:3000/api/health

---

## ⚙️ Detailed Setup

### Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
```bash
cp ../.env.example ../.env
```

Edit `.env` file with your database and email settings:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=limi_dev
DB_USER=postgres
DB_PASSWORD=your_password

EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your_app_password

JWT_SECRET=your_super_secret_key
```

### 3. Initialize Database
```bash
npm run db:migrate
```

### 4. Start Backend Server
```bash
npm run dev
```

Server will run on `http://localhost:3000`

---

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Frontend will run on `http://localhost:3001`

---

## Electron Client Setup

### 1. Install Dependencies
```bash
cd client/electron
npm install
```

### 2. Start Development
```bash
npm run dev
```

### 3. Build for Distribution
```bash
npm run build
```

Builds will be created in the `dist` folder:
- Windows: `.exe` and `.msi` installers
- macOS: `.dmg` image
- Linux: `.AppImage` and `.deb`

---

## Full Stack Setup (One Command)

From the root directory:
```bash
npm install
npm run install:all
npm run dev
```

This will:
1. Install all dependencies for root, backend, frontend, and client
2. Start all three servers in development mode

---

## 🐳 Docker Setup (Alternative)

If you prefer Docker over native installation:

### Build Docker Image
```bash
docker build -t limi:latest .
```

### Run Container
```bash
docker run -p 3000:3000 --env-file .env limi:latest
```

### Docker Compose (Full Stack)
```bash
docker-compose up -d
```

---

## Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use, update the PORT in `.env` or package.json scripts.

### Database Connection Error
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Run: `npm run db:migrate`

### Email Not Sending
- Enable "Less secure app access" for Gmail
- Use an app-specific password if 2FA is enabled
- Check EMAIL_USER and EMAIL_PASSWORD in `.env`

### Electron Build Fails
On Windows, you may need Visual C++ Build Tools:
```bash
npm install --global windows-build-tools
```

---

## Development Tips

1. **Hot Reload**: Frontend and Electron automatically reload on code changes
2. **Database Inspection**: Use pgAdmin or connect with your PostgreSQL client
3. **API Testing**: Use Postman or VS Code REST Client to test endpoints
4. **Email Testing**: Use Mailtrap for testing emails without actual SMTP

---

## Next Steps

1. Create your first Guardian account via the frontend
2. Add a child profile
3. Register a device
4. Create blocking rules
5. Install the client on a test device
