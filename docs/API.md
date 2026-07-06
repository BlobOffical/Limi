# Limi API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All endpoints except `/auth/register` and `/auth/login` require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register
**POST** `/auth/register`

Request:
```json
{
  "email": "parent@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "parent@example.com",
    "name": "John Doe"
  }
}
```

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "parent@example.com",
  "password": "securePassword123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

## Children Endpoints

### Get All Children
**GET** `/children`

Response:
```json
[
  {
    "id": "child-id-1",
    "name": "Alice",
    "dateOfBirth": "2012-05-15",
    "createdAt": "2024-01-01T10:00:00Z"
  }
]
```

### Create Child
**POST** `/children`

Request:
```json
{
  "name": "Alice",
  "dateOfBirth": "2012-05-15"
}
```

### Get Child Details
**GET** `/children/:childId`

### Update Child
**PUT** `/children/:childId`

### Delete Child
**DELETE** `/children/:childId`

---

## Device Endpoints

### Get All Devices
**GET** `/devices`

### Register Device
**POST** `/devices`

Request:
```json
{
  "childId": "child-id-1",
  "deviceName": "Alice's Laptop",
  "deviceType": "windows",
  "deviceId": "unique-device-identifier"
}
```

### Get Device Details
**GET** `/devices/:deviceId`

### Update Device
**PUT** `/devices/:deviceId`

### Delete Device
**DELETE** `/devices/:deviceId`

---

## Blocking Rules Endpoints

### Get Block Rules
**GET** `/devices/:deviceId/rules`

### Create Block Rule
**POST** `/devices/:deviceId/rules`

Request:
```json
{
  "ruleType": "website",
  "target": "youtube.com",
  "blockReason": "During school hours",
  "startTime": "08:00",
  "endTime": "15:00",
  "daysOfWeek": "1,2,3,4,5",
  "dailyLimitMinutes": 0
}
```

### Update Block Rule
**PUT** `/devices/:deviceId/rules/:ruleId`

### Delete Block Rule
**DELETE** `/devices/:deviceId/rules/:ruleId`

---

## Uninstall Request Endpoints

### Request Uninstall
**POST** `/devices/:deviceId/uninstall-request`

Response:
```json
{
  "id": "request-id",
  "deviceId": "device-id",
  "authorizationCode": "1234567",
  "expiresAt": "2024-01-01T10:15:00Z"
}
```

### Authorize Uninstall
**POST** `/uninstall-requests/:requestId/authorize`

Request:
```json
{
  "authorizationCode": "1234567"
}
```

---

## Activity Log Endpoints

### Get Activity Logs
**GET** `/devices/:deviceId/logs`

Query Parameters:
- `startDate`: ISO 8601 date
- `endDate`: ISO 8601 date
- `limit`: Number of records (default: 100)
- `offset`: Pagination offset (default: 0)

---

## Error Responses

### 401 Unauthorized
```json
{
  "error": "Invalid token"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 400 Bad Request
```json
{
  "error": "Validation error",
  "details": ["Email is required", "Password must be at least 8 characters"]
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal Server Error"
}
```

---

## Webhooks (for Client Applications)

### Device Status Update
Event: `device.status_update`
```json
{
  "deviceId": "device-id",
  "status": "online",
  "lastSeen": "2024-01-01T10:00:00Z"
}
```

### Uninstall Request
Event: `device.uninstall_request`
```json
{
  "deviceId": "device-id",
  "requestId": "request-id",
  "authorizationCode": "1234567"
}
```

### Activity Detected
Event: `device.activity`
```json
{
  "deviceId": "device-id",
  "activityType": "website_visit",
  "target": "youtube.com",
  "timestamp": "2024-01-01T10:00:00Z"
}
```
