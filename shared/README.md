# Shared Types and Utilities

This package contains shared TypeScript types and utility functions used across Limi.

## Directory Structure

```
shared/
├── types/
│   ├── user.ts
│   ├── device.ts
│   ├── rules.ts
│   └── activity.ts
├── utils/
│   ├── validators.ts
│   ├── formatters.ts
│   └── helpers.ts
└── package.json
```

## Usage

### Import Types

```typescript
import { User, Child, Device } from '@limi/shared'

const user: User = {
  id: '123',
  email: 'parent@example.com',
  name: 'John Doe'
}
```

### Import Utilities

```typescript
import { validateEmail, formatBytes } from '@limi/shared'

const isValid = validateEmail('test@example.com')
const formatted = formatBytes(1024 * 1024) // "1 MB"
```

## Available Types

- `User`: Guardian/Parent user
- `Child`: Child profile
- `Device`: Child device
- `BlockRule`: Website/App blocking rule
- `ActivityLog`: Device activity log
- `UninstallRequest`: Uninstall authorization request

## Available Utilities

- `validateEmail(email: string): boolean`
- `validatePassword(password: string): boolean`
- `formatBytes(bytes: number): string`
- `generateCode(length: number): string`
- `sleep(ms: number): Promise<void>`

See individual files in `types/` and `utils/` for complete documentation.
