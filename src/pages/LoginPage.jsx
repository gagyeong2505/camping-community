import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import AuthCard from '../components/AuthCard.jsx'
import useMockAuth from '../hooks/useMockAuth.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// 디자인 초안: 입력 검사까지만 하고, 실제 로그인 대신 "회원 보기"로 전환할 수 있다.
function LoginPage() {
  const { signIn } = useMockAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const change = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!EMAIL_PATTERN.test(values.email)) next.email = '이메일 형식을 확인해 주세요.'
    if (values.password.length < 8) next.password = '비밀번호는 8자 이상이에요.'
    setErrors(next)
    setSubmitted(Object.keys(next).length === 0)
  }

  const continueAsMember = () => {
    signIn()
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
        <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1 }}>
          로그인
        </Button>
      </Stack>

      {submitted && (
        <Alert
          severity="info"
          sx={{ mt: 3, borderRadius: 3 }}
          action={
            <Button color="inherit" size="small" onClick={continueAsMember} sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
              회원 보기
            </Button>
          }
        >
          디자인 초안이라 실제 로그인은 없어요. 회원 화면으로 둘러볼까요?
        </Alert>
      )}
    </AuthCard>
  )
}

export default LoginPage
