import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import AuthCard from '../components/AuthCard.jsx'
import useAuth from '../hooks/useAuth.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(false)
  const [failure, setFailure] = useState('')

  const change = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setFailure('')
  }

  const submit = async (event) => {
    event.preventDefault()
    const next = {}
    if (!EMAIL_PATTERN.test(values.email)) next.email = '이메일 형식을 확인해 주세요.'
    if (values.password.length < 8) next.password = '비밀번호는 8자 이상이에요.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setPending(true)
    const error = await signIn({ email: values.email.trim(), password: values.password })
    setPending(false)
    if (error) return setFailure(error)
    navigate(from ? `${from.pathname}${from.search}` : '/', { replace: true })
  }

  return (
    <AuthCard
      title="다시 만나 반가워요"
      subtitle="로그인하고 캠핑 이야기를 나눠요"
      footer={
        <>
          아직 계정이 없나요?{' '}
          <Link component={RouterLink} to="/signup" state={{ from }} sx={{ fontWeight: 700 }}>
            회원가입
          </Link>
        </>
      }
    >
      <Stack component="form" noValidate onSubmit={submit} sx={{ gap: 2 }}>
        <TextField
          label="이메일"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={change('email')}
          error={Boolean(errors.email)}
          helperText={errors.email}
          fullWidth
        />
        <TextField
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={change('password')}
          error={Boolean(errors.password)}
          helperText={errors.password}
          fullWidth
        />
        <Button type="submit" variant="contained" size="large" fullWidth disabled={pending} sx={{ mt: 1 }}>
          {pending ? '로그인하는 중…' : '로그인'}
        </Button>
      </Stack>

      {failure && (
        <Alert severity="error" role="alert" sx={{ mt: 3, borderRadius: 3 }}>
          {failure}
        </Alert>
      )}
    </AuthCard>
  )
}

export default LoginPage
