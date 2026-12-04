import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import AuthCard from '../components/AuthCard.jsx'
import useMockAuth from '../hooks/useMockAuth.js'
import { getUserByNickname } from '../data/users.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}
  if (!EMAIL_PATTERN.test(values.email)) errors.email = '이메일 형식을 확인해 주세요.'
  const nickname = values.nickname.trim()
  if (nickname.length < 2 || nickname.length > 20) errors.nickname = '닉네임은 2~20자로 정해 주세요.'
  else if (getUserByNickname(nickname)) errors.nickname = '이미 쓰고 있는 닉네임이에요.'
  if (values.password.length < 8) errors.password = '비밀번호는 8자 이상으로 정해 주세요.'
  if (values.confirm !== values.password) errors.confirm = '비밀번호가 서로 달라요.'
  return errors
}

function SignupPage() {
  const { signIn } = useMockAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [values, setValues] = useState({ email: '', nickname: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const change = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const next = validate(values)
    setErrors(next)
    setSubmitted(Object.keys(next).length === 0)
  }

  const fields = [
    { key: 'email', label: '이메일', type: 'email', autoComplete: 'email' },
    { key: 'nickname', label: '닉네임', autoComplete: 'nickname', hint: '2~20자, 다른 캠퍼에게 보이는 이름이에요' },
    { key: 'password', label: '비밀번호', type: 'password', autoComplete: 'new-password', hint: '8자 이상' },
    { key: 'confirm', label: '비밀번호 확인', type: 'password', autoComplete: 'new-password' },
  ]

  return (
    <AuthCard
      title="모닥불에 오신 걸 환영해요"
      subtitle="가입하고 캠핑 이야기를 나눠요"
      footer={
        <>
          이미 계정이 있나요?{' '}
          <Link component={RouterLink} to="/login" state={{ from }} sx={{ fontWeight: 700 }}>
            로그인
          </Link>
        </>
      }
    >
      <Stack component="form" noValidate onSubmit={submit} sx={{ gap: 2 }}>
        {fields.map((field) => (
          <TextField
            key={field.key}
            label={field.label}
            type={field.type ?? 'text'}
            autoComplete={field.autoComplete}
            value={values[field.key]}
            onChange={change(field.key)}
            error={Boolean(errors[field.key])}
            helperText={errors[field.key] ?? field.hint}
            fullWidth
          />
        ))}
        <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1 }}>
          가입하기
        </Button>
      </Stack>

      {submitted && (
        <Alert
          severity="info"
          sx={{ mt: 3, borderRadius: 3 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                signIn()
                navigate(from ? `${from.pathname}${from.search}` : '/', { replace: true })
              }}
              sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}
            >
              회원 보기
            </Button>
          }
        >
          디자인 초안이라 실제 가입은 없어요. 예시 회원 화면으로 둘러볼까요?
        </Alert>
      )}
    </AuthCard>
  )
}

export default SignupPage
