export interface Child {
  id: string
  userId: string
  name: string
  dateOfBirth?: Date
  createdAt?: Date
}

export interface Device {
  id: string
  childId: string
  deviceName: string
  deviceType: 'windows' | 'macos' | 'linux'
  deviceId: string
  lastSeen?: Date
  isActive: boolean
}

export interface BlockRule {
  id: string
  deviceId: string
  ruleType: 'website' | 'app'
  target: string
  blockReason?: string
  startTime?: string
  endTime?: string
  daysOfWeek?: string
  dailyLimitMinutes: number
}

export interface ActivityLog {
  id: string
  deviceId: string
  activityType: string
  details?: any
  timestamp: Date
}

export interface UninstallRequest {
  id: string
  deviceId: string
  authorizationCode: string
  isAuthorized: boolean
  createdAt: Date
  expiresAt: Date
  authorizedAt?: Date
}
