# Database Schema

## Overview

Limi uses PostgreSQL as the primary data store. This document describes the complete schema.

## Tables

### users
Guardian/Parent accounts

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### children
Child profiles linked to guardians

```sql
CREATE TABLE children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  date_of_birth DATE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_children_user_id ON children(user_id);
```

### devices
Child devices with installed Limi client

```sql
CREATE TABLE devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  device_name VARCHAR(255) NOT NULL,
  device_type ENUM('windows', 'macos', 'linux') NOT NULL,
  device_id VARCHAR(255) UNIQUE NOT NULL,
  last_seen TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_devices_child_id ON devices(child_id);
CREATE INDEX idx_devices_device_id ON devices(device_id);
```

### block_rules
Website/App blocking rules

```sql
CREATE TABLE block_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id UUID NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  rule_type ENUM('website', 'app') NOT NULL,
  target VARCHAR(255) NOT NULL,
  block_reason VARCHAR(255),
  start_time VARCHAR(5),
  end_time VARCHAR(5),
  days_of_week VARCHAR(13),
  daily_limit_minutes INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_block_rules_device_id ON block_rules(device_id);
CREATE INDEX idx_block_rules_rule_type ON block_rules(rule_type);
```

### uninstall_requests
Uninstall authorization requests with one-time codes

```sql
CREATE TABLE uninstall_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id UUID NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  authorization_code VARCHAR(7) UNIQUE NOT NULL,
  is_authorized BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP NOT NULL,
  authorized_at TIMESTAMP
);

CREATE INDEX idx_uninstall_requests_device_id ON uninstall_requests(device_id);
CREATE INDEX idx_uninstall_requests_code ON uninstall_requests(authorization_code);
CREATE INDEX idx_uninstall_requests_expires ON uninstall_requests(expires_at);
```

### activity_logs
Device activity tracking

```sql
CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id UUID NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  activity_type VARCHAR(50) NOT NULL,
  details JSONB,
  timestamp TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_activity_logs_device_id ON activity_logs(device_id);
CREATE INDEX idx_activity_logs_timestamp ON activity_logs(timestamp);
CREATE INDEX idx_activity_logs_type ON activity_logs(activity_type);
```

## Relationships

```
users (1) ──── (M) children
children (1) ──── (M) devices
devices (1) ──── (M) block_rules
devices (1) ──── (M) uninstall_requests
devices (1) ──── (M) activity_logs
```

## Sample Queries

### Get Guardian's Children with Devices
```sql
SELECT 
  c.id, c.name, d.device_id, d.device_name, d.is_active
FROM children c
LEFT JOIN devices d ON c.id = d.child_id
WHERE c.user_id = 'guardian-id'
ORDER BY c.name, d.created_at;
```

### Get Active Block Rules for Device
```sql
SELECT * FROM block_rules
WHERE device_id = 'device-id'
  AND is_active = true
  AND (
    days_of_week IS NULL 
    OR days_of_week LIKE CONCAT('%', DAYOFWEEK(NOW())-1, '%')
  )
ORDER BY rule_type;
```

### Get Today's Activity Summary
```sql
SELECT 
  activity_type,
  COUNT(*) as count,
  MAX(timestamp) as last_activity
FROM activity_logs
WHERE device_id = 'device-id'
  AND DATE(timestamp) = CURDATE()
GROUP BY activity_type
ORDER BY last_activity DESC;
```

### Find Expired Uninstall Requests
```sql
SELECT * FROM uninstall_requests
WHERE expires_at < NOW()
  AND is_authorized = false
ORDER BY expires_at DESC;
```

## Performance Optimization

### Indexes
- Primary keys (automatic)
- Foreign keys for joins
- Timestamps for date range queries
- Enum columns for filtering
- JSONB columns with GIN indexes (future)

### Query Optimization
- Use connection pooling (Sequelize)
- Pagination for large result sets
- Selective column retrieval
- Archive old activity logs (older than 90 days)

### Backup Strategy
- Daily automated backups to S3
- Point-in-time recovery enabled
- Monthly backup verification
- Encryption at rest

## Migration Management

Using Sequelize Migrations:
```bash
npm run sequelize migration:generate --name add-column-name
npm run sequelize db:migrate
npm run sequelize db:migrate:undo
```

## Future Enhancements

- Add session tracking table
- Add rate limiting tracking
- Add audit logs for compliance
- Add encryption for sensitive fields
- Partitioning activity_logs by date
