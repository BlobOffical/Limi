export interface User {
  id: string
  email: string
  name: string
  passwordHash?: string
  createdAt?: Date
  updatedAt?: Date
}

export interface UserResponse {
  id: string
  email: string
  name: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  token: string
  userId: string
  user?: UserResponse
}
