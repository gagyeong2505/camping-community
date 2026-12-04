import { Navigate, useLocation } from 'react-router-dom'
import useMockAuth from '../hooks/useMockAuth.js'

// 비회원이면 로그인 화면으로 보내고, 로그인 뒤 원래 화면으로 돌아온다.
function RequireAuth({ children }) {
  const { isMember } = useMockAuth()
  const location = useLocation()
  if (!isMember) return <Navigate to="/login" replace state={{ from: location }} />
  return children
}

export default RequireAuth
