import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import LoginPrompt from './LoginPrompt.jsx'
import { AuthContext } from '../hooks/useAuth.js'
import { toUser } from '../utils/records.js'
import { removeImages, supabase, uploadImage } from '../utils/supabase.js'

const NOT_CONFIGURED = '로그인 설정이 아직 없어요. 관리자에게 문의해 주세요.'

// Supabase 오류를 화면에 보여 줄 한국어 문장으로 바꾼다.
function toMessage(error) {
  const text = error.message ?? ''
  if (text.includes('Invalid login credentials')) return '이메일 또는 비밀번호가 맞지 않아요.'
  if (text.includes('already registered')) return '이미 가입한 이메일이에요.'
  if (text.includes('Database error saving new user')) return '이미 쓰고 있는 닉네임이에요.'
  if (text.includes('Email not confirmed')) return '이메일 인증을 마친 뒤 로그인해 주세요.'
  if (error.code === '23505') return '이미 쓰고 있는 닉네임이에요.'
  if (error.status === 429) return '요청이 많아요. 잠시 후 다시 시도해 주세요.'
  return '문제가 생겼어요. 잠시 후 다시 시도해 주세요.'
}

function AuthProvider({ children }) {
  // undefined = 세션 확인 중, null = 비회원
  const [session, setSession] = useState(supabase ? undefined : null)
  const [profile, setProfile] = useState(null)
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

  useEffect(() => {
    if (!supabase) return undefined
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  const authUser = session?.user
  useEffect(() => {
    if (!authUser) return undefined
    let active = true
    supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return
        // 프로필을 못 읽으면 가입 때 넘긴 닉네임으로 대신 보여 준다.
        setProfile(data ?? { id: authUser.id, nickname: authUser.user_metadata?.nickname ?? '캠퍼', created_at: authUser.created_at })
      })
    return () => {
      active = false
    }
  }, [authUser])

  const user = useMemo(() => (authUser && profile?.id === authUser.id ? toUser(profile) : null), [authUser, profile])
  const isMember = Boolean(user)
  const ready = session !== undefined && (!authUser || Boolean(user))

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
      user,
      isMember,
      ready,
      // 성공하면 null, 실패하면 보여 줄 오류 문장을 돌려준다.
      signIn: async ({ email, password }) => {
        if (!supabase) return NOT_CONFIGURED
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return error ? toMessage(error) : null
      },
      // 이메일 인증이 켜져 있으면 needsConfirm으로 알려 준다.
      signUp: async ({ email, password, nickname }) => {
        if (!supabase) return { error: NOT_CONFIGURED }
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { nickname } } })
        if (error) return { error: toMessage(error) }
        return { needsConfirm: !data.session }
      },
      signOut: async () => {
        setProfile(null)
        if (supabase) await supabase.auth.signOut()
      },
      isNicknameTaken: async (nickname) => {
        if (!supabase) return false
        const { count } = await supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('nickname', nickname)
        return count > 0
      },
      // avatar: 새 파일(File), null(기본 아바타로), undefined(그대로). 성공하면 null, 실패하면 오류 문장.
      updateProfile: async ({ nickname, bio, styles, avatar }) => {
        try {
          const changes = { nickname: nickname.trim(), bio, styles }
          if (avatar instanceof File) changes.avatar_url = await uploadImage('avatars', user.id, avatar)
          else if (avatar === null) changes.avatar_url = null
          const { data, error } = await supabase.from('profiles').update(changes).eq('id', user.id).select().single()
          if (error) throw error
          if ('avatar_url' in changes && user.avatarUrl) removeImages('avatars', [user.avatarUrl])
          setProfile(data)
          return null
        } catch (error) {
          return toMessage(error)
        }
      },
      requireMember,
    }),
    [user, isMember, ready, requireMember],
  )

  const closePrompt = () => setPrompt((current) => ({ ...current, open: false }))

  const goToLogin = () => {
    closePrompt()
    navigate('/login', { state: { from: location } })
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginPrompt open={prompt.open} message={prompt.message} onClose={closePrompt} onLogin={goToLogin} />
    </AuthContext.Provider>
  )
}

export default AuthProvider
