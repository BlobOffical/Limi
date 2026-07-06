import { create } from 'zustand'

interface AuthStore {
  token: string | null
  userId: string | null
  setAuth: (token: string, userId: string) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: localStorage.getItem('authToken'),
  userId: localStorage.getItem('userId'),
  setAuth: (token: string, userId: string) => {
    localStorage.setItem('authToken', token)
    localStorage.setItem('userId', userId)
    set({ token, userId })
  },
  clearAuth: () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userId')
    set({ token: null, userId: null })
  }
}))
