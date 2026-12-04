import { useCallback, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import LoginPrompt from './LoginPrompt.jsx'
import { MockAuthContext } from '../hooks/useMockAuth.js'
import { CURRENT_USER_ID, getUser } from '../data/users.js'

function MockAuthProvider({ children }) {
  const [isMember, setIsMember] = useState(false)
  const [prompt, setPrompt] = useState({ open: false, message: '' })
  const location = useLocation()
  const navigate = useNavigate()
  const path = location.pathname + location.search
  const [promptPath, setPromptPath] = useState(path)

  // 다른 화면으로 이동하면 로그인 안내를 닫는다.
  if (promptPath !== path) {
    setPromptPath(path)
    if (prompt.open) setPrompt((current) => ({ ...current, open: false }))
  }

  // 비회원이면 로그인 안내를 띄우고 false를 돌려준다.
  const requireMember = useCallback(
    (message) => {
      if (isMember) return true
      setPrompt({ open: true, message })
      return false
    },
    [isMember],
  )

  const value = useMemo(
    () => ({
      user: isMember ? getUser(CURRENT_USER_ID) : null,
      isMember,
      signIn: () => setIsMember(true),
      signOut: () => setIsMember(false),
      requireMember,
    }),
    [isMember, requireMember],
  )

  const closePrompt = () => setPrompt((current) => ({ ...current, open: false }))

  const goToLogin = () => {
    closePrompt()
    navigate('/login', { state: { from: location } })
  }

  return (
    <MockAuthContext.Provider value={value}>
      {children}
      <LoginPrompt open={prompt.open} message={prompt.message} onClose={closePrompt} onLogin={goToLogin} />
    </MockAuthContext.Provider>
  )
}

export default MockAuthProvider
