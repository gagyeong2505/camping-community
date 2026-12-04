import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import UserAvatar from './UserAvatar.jsx'
import useMockAuth from '../hooks/useMockAuth.js'

const MAX_LENGTH = 1000

// 댓글·답글·수정 입력창. Ctrl+Enter로 등록한다.
function CommentForm({ initialValue = '', placeholder = '따뜻한 댓글을 남겨 주세요', submitLabel = '등록', onSubmit, onCancel, autoFocus = false, compact = false }) {
  const { user } = useMockAuth()
  const [value, setValue] = useState(initialValue)
  const trimmed = value.trim()
  const canSubmit = trimmed.length > 0 && trimmed.length <= MAX_LENGTH && trimmed !== initialValue.trim()

  const submit = () => {
    if (!canSubmit) return
    onSubmit(trimmed)
    setValue('')
  }

  return (
    <Stack direction="row" sx={{ gap: 1.5, alignItems: 'flex-start' }}>
      {!compact && <UserAvatar user={user} size={36} sx={{ mt: 0.5, display: { xs: 'none', sm: 'flex' } }} />}
      <Box sx={{ flex: 1 }}>
        <TextField
          fullWidth
          multiline
          minRows={compact ? 1 : 2}
          value={value}
          autoFocus={autoFocus}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
              event.preventDefault()
              submit()
            }
          }}
          placeholder={placeholder}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH, 'aria-label': placeholder } }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3, bgcolor: 'background.paper' } }}
        />
        <Stack direction="row" sx={{ mt: 1, alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="caption" color="text.secondary">
            {value.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()}
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              {' · Ctrl+Enter로 등록'}
            </Box>
          </Typography>
          <Stack direction="row" sx={{ gap: 1 }}>
            {onCancel && (
              <Button onClick={onCancel} color="inherit" size="small">
                취소
              </Button>
            )}
            <Button onClick={submit} disabled={!canSubmit} variant="contained" size="small">
              {submitLabel}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Stack>
  )
}

export default CommentForm
