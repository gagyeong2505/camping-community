import { createContext, useContext } from 'react'

// Supabase에 저장된 글, 댓글, 좋아요, 저장 목록
export const CommunityContext = createContext(null)

export default function useCommunity() {
  return useContext(CommunityContext)
}
