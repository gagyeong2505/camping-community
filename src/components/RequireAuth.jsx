import { Navigate, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'

// 비회원이면 로그인 화면으로 보내고, 로그인 뒤 원래 화면으로 돌아온다.
// 새로고침 직후에는 세션을 확인할 때까지 기다린다.
function RequireAuth({ children }) {
  const { isMember, ready } = useAuth()
  const location = useLocation()
  if (!ready) return null
  if (!isMember) return <Navigate to="/login" replace state={{ from: location }} />
  return children
}

export default RequireAuth
