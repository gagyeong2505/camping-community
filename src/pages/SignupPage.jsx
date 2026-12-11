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

function validate(values) {
  const errors = {}
  if (!EMAIL_PATTERN.test(values.email)) errors.email = '이메일 형식을 확인해 주세요.'
  const nickname = values.nickname.trim()
  if (nickname.length < 2 || nickname.length > 20) errors.nickname = '닉네임은 2~20자로 정해 주세요.'
  if (values.password.length < 8) errors.password = '비밀번호는 8자 이상으로 정해 주세요.'
  if (values.confirm !== values.password) errors.confirm = '비밀번호가 서로 달라요.'
  return errors
}

function SignupPage() {
  const { signUp, isNicknameTaken } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [values, setValues] = useState({ email: '', nickname: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(false)
  const [failure, setFailure] = useState('')
  const [needsConfirm, setNeedsConfirm] = useState(false)

  const change = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setFailure('')
  }

  const submit = async (event) => {
    event.preventDefault()
    const next = validate(values)
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setPending(true)
    const nickname = values.nickname.trim()
    if (await isNicknameTaken(nickname)) {
      setPending(false)
      return setErrors({ nickname: '이미 쓰고 있는 닉네임이에요.' })
    }
    const result = await signUp({ email: values.email.trim(), password: values.password, nickname })
    setPending(false)
    if (result.error) return setFailure(result.error)
    if (result.needsConfirm) return setNeedsConfirm(true)
    navigate(from ? `${from.pathname}${from.search}` : '/', { replace: true })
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
        <Button type="submit" variant="contained" size="large" fullWidth disabled={pending} sx={{ mt: 1 }}>
          {pending ? '가입하는 중…' : '가입하기'}
        </Button>
      </Stack>

      {failure && (
        <Alert severity="error" role="alert" sx={{ mt: 3, borderRadius: 3 }}>
          {failure}
        </Alert>
      )}

      {needsConfirm && (
        <Alert severity="success" sx={{ mt: 3, borderRadius: 3 }}>
          가입 메일을 보냈어요. 메일의 인증 링크를 누른 뒤 로그인해 주세요.
        </Alert>
      )}
    </AuthCard>
  )
}

export default SignupPage
