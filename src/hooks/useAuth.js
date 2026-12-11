import { createContext, useContext } from 'react'

// Supabase 로그인 상태와 회원 프로필
export const AuthContext = createContext(null)

export default function useAuth() {
  return useContext(AuthContext)
}
