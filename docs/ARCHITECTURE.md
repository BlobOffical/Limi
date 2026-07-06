# Architecture Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        GUARDIAN PORTAL                          │
│                    (React Web Application)                       │
│  - Dashboard & Analytics                                        │
│  - Child Management                                             │
│  - Device Management                                            │
│  - Rule Configuration                                           │
│  - Activity Monitoring                                          │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                     LIMI BACKEND API                            │
│                  (Node.js + Express.js)                         │
│  ┌────────────────┬─────────────────────┬──────────────┐        │
│  │  Auth Service  │  Email Service      │  Rule Engine │        │
│  └────────────────┴─────────────────────┴──────────────┘        │
│  ┌────────────────────────────────────────────────────┐        │
│  │          PostgreSQL Database                       │        │
│  │  - Users | Children | Devices | Rules | Logs      │        │
│  └────────────────────────────────────────────────────┘        │
└────────┬──────────────┬──────────────┬──────────────────────────┘
         │              │              │
         │ HTTPS        │ HTTPS        │ Email (SMTP)
         ▼              ▼              ▼
    ┌────────┐     ┌──────────┐   ┌────────┐
    │ WINDOWS│     │  MACOS   │   │  EMAIL │
    │ CLIENT │     │  CLIENT  │   │ SERVICE│
    │Electron│     │ Electron │   │        │
    └────────┘     └──────────┘   └────────┘
         │              │
         │ HTTPS        │ HTTPS
         ▼              ▼
    ┌──────────────────────────────┐
    │   LINUX CLIENT (Electron)    │
    └──────────────────────────────┘
```

## Data Flow

### 1. Guardian Registration
```
Guardian → Portal → Backend API → PostgreSQL
                 ↓
            Email Service → Parent Email
```

### 2. Device Registration
```
Child Device → Client App → Backend API → PostgreSQL
           ↓
      Device ID Stored
```

### 3. Block Rule Application
```
Guardian → Portal → Backend API → Database
                 ↓
            Send to Device via HTTPS
                 ↓
         Client App Applies Rule
```

### 4. Uninstall Authorization Flow
```
Child Device → Request Uninstall → Backend API
                              ↓
                         Generate 7-digit Code
                              ↓
                         Email to Guardian
                              ↓
                         Guardian Approves
                              ↓
                    Device Receives Code
                              ↓
                         Uninstall Authorized
```

### 5. Activity Monitoring
```
Child Device → Monitor Activity → Send to Backend → Dashboard
         ↓                                              ↓
    Website Visit                        Guardian Reviews Logs
    App Launch                           Real-time Updates
    Block Event
```

## Component Responsibilities

### Frontend (React Portal)
- User authentication & session management
- Dashboard & data visualization
- Child & device management UI
- Rule configuration interface
- Activity log viewer
- Real-time notifications (WebSocket)

### Backend (Node.js API)
- Authentication & authorization (JWT)
- Email service (nodemailer)
- Database operations (Sequelize ORM)
- Business logic & rule enforcement
- API rate limiting & security
- Webhook notifications

### Client (Electron)
- Local system monitoring
- Website blocking (DNS/hosts file)
- App process monitoring
- Time-based rule enforcement
- Periodic syncing with backend
- Secure storage of device credentials

### Database (PostgreSQL)
- User accounts & sessions
- Child profiles & relationships
- Device registrations
- Block rules & schedules
- Activity logs
- Uninstall requests & codes

### Email Service
- Registration verification
- Password resets
- Uninstall authorization codes
- Weekly activity summaries
- Alert notifications

## Security Layers

1. **Network**: HTTPS/TLS encryption for all communication
2. **Authentication**: JWT tokens with expiration
3. **Authorization**: Role-based access control (Guardian vs Client)
4. **Data**: Password hashing, sensitive data encryption
5. **Device**: Secure device ID storage, sandboxed process monitoring
6. **API**: Rate limiting, input validation, CORS policies

## Scalability Considerations

### Current Architecture
- Single backend instance
- Monolithic PostgreSQL database
- Direct device-to-API connections

### Future Enhancements
- Load balancer for multiple backend instances
- Database read replicas
- Redis caching layer
- Message queue for async jobs
- CDN for static assets
- Microservices for specific features

## Deployment Topologies

### Development
```
Docker Compose: Backend + Frontend + PostgreSQL
Electron/Web: Localhost connections
```

### Production
```
AWS/Azure: Backend on EC2/VM
RDS: Managed PostgreSQL
CloudFront: CDN for frontend
S3: Static asset storage
Lambda: Scheduled jobs
SES/SendGrid: Email service
```

## Monitoring & Logging

### Backend Monitoring
- Application performance monitoring (APM)
- Error tracking (Sentry)
- Structured logging (Winston)
- Database query optimization

### Client Monitoring
- Crash reporting
- Performance metrics
- Sync status tracking
- Resource usage monitoring

### Dashboard Metrics
- Active devices count
- API response times
- Email delivery rates
- Block rule effectiveness
- User engagement metrics
