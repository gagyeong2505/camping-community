import { createContext, useContext } from 'react'

// 좋아요, 저장, 댓글을 화면 안에서만 바꾸는 로컬 상태
export const CommunityContext = createContext(null)

export default function useCommunity() {
  return useContext(CommunityContext)
}
