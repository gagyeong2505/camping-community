import { createContext, useContext } from 'react'

// 실제 로그인 대신 "비회원 / 회원 보기"를 전환하는 목업 인증
export const MockAuthContext = createContext(null)

export default function useMockAuth() {
  return useContext(MockAuthContext)
}
