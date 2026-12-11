import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import FormHelperText from '@mui/material/FormHelperText'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined'
import TagChips from '../components/TagChips.jsx'
import UserAvatar from '../components/UserAvatar.jsx'
import useCommunity from '../hooks/useCommunity.js'
import useAuth from '../hooks/useAuth.js'
import { TAG_GROUPS } from '../data/categories.js'

const MAX_AVATAR_BYTES = 2 * 1024 * 1024
const MAX_STYLES = 3
const BIO_LENGTH = 60

function checkNickname(nickname, myId, getUserByNickname) {
  const value = nickname.trim()
  if (value.length < 2 || value.length > 20) return { ok: false, text: '닉네임은 2~20자로 정해 주세요.' }
  const owner = getUserByNickname(value)
  if (owner && owner.id !== myId) return { ok: false, text: '이미 쓰고 있는 닉네임이에요.' }
  return { ok: true, text: owner ? '지금 쓰고 있는 닉네임이에요.' : '사용할 수 있는 닉네임이에요.' }
}

function ProfileEditPage() {
  const { user, updateProfile } = useAuth()
  const { notify, getUserByNickname } = useCommunity()
  const navigate = useNavigate()
  const inputRef = useRef(null)
  // avatar: 새 사진 미리보기 URL, avatarFile: 새 파일(File) · null(기본 아바타로) · undefined(그대로)
  const [avatar, setAvatar] = useState(null)
  const [avatarFile, setAvatarFile] = useState(undefined)
  const [saving, setSaving] = useState(false)
  const [failure, setFailure] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const [nickname, setNickname] = useState(user.nickname)
  const [bio, setBio] = useState(user.bio)
  const [styles, setStyles] = useState(user.styles)
  const nicknameCheck = checkNickname(nickname, user.id, getUserByNickname)

  useEffect(() => () => avatar && URL.revokeObjectURL(avatar), [avatar])

  const pickAvatar = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setAvatarError('이미지 파일만 올릴 수 있어요.')
    if (file.size > MAX_AVATAR_BYTES) return setAvatarError('2MB 이하 이미지만 올릴 수 있어요.')
    setAvatarError('')
    setAvatar(URL.createObjectURL(file))
    setAvatarFile(file)
  }

  const resetAvatar = () => {
    setAvatar(null)
    setAvatarFile(user.avatarUrl ? null : undefined)
  }

  const toggleStyle = (tag) => {
    if (styles.includes(tag)) setStyles(styles.filter((item) => item !== tag))
    else if (styles.length < MAX_STYLES) setStyles([...styles, tag])
  }

  const save = async (event) => {
    event.preventDefault()
    if (!nicknameCheck.ok) return
    setSaving(true)
    const error = await updateProfile({ nickname, bio, styles, avatar: avatarFile })
    setSaving(false)
    if (error) return setFailure(error)
    notify('프로필을 저장했어요')
    navigate('/me')
  }

  return (
    <Container maxWidth="sm" sx={{ pt: { xs: 4, md: 6 } }}>
      <Typography variant="h1">프로필 편집</Typography>
      <Card component="form" noValidate onSubmit={save} sx={{ mt: 3, p: { xs: 3, sm: 4 }, borderRadius: '20px' }}>
        <Stack sx={{ gap: 4 }}>
          <Stack direction="row" sx={{ gap: 3, alignItems: 'center' }}>
            {/* 정사각형으로 잘린 모습을 원형으로 미리 보여 준다. */}
            <UserAvatar user={avatarFile === null ? { ...user, avatarUrl: undefined } : user} src={avatar ?? undefined} size={96} />
            <Stack sx={{ gap: 1, alignItems: 'flex-start' }}>
              <Button variant="outlined" startIcon={<AddPhotoAlternateOutlinedIcon />} onClick={() => inputRef.current?.click()}>
                사진 바꾸기
              </Button>
              {(avatar || (user.avatarUrl && avatarFile !== null)) && (
                <Button size="small" color="inherit" onClick={resetAvatar} sx={{ color: 'text.secondary' }}>
                  기본 아바타로
                </Button>
              )}
              <Typography variant="caption" color={avatarError ? 'error' : 'text.secondary'}>
                {avatarError || '2MB 이하 · 정사각형으로 잘려요'}
              </Typography>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(event) => {
                  pickAvatar(event.target.files?.[0])
                  event.target.value = ''
                }}
              />
            </Stack>
          </Stack>

          <TextField
            label="닉네임"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            error={!nicknameCheck.ok}
            helperText={nicknameCheck.text}
            slotProps={{ htmlInput: { maxLength: 20 }, formHelperText: { sx: { color: nicknameCheck.ok ? 'primary.main' : undefined } } }}
            fullWidth
          />

          <TextField
            label="한 줄 소개"
            value={bio}
            onChange={(event) => setBio(event.target.value.slice(0, BIO_LENGTH))}
            helperText={`${bio.length} / ${BIO_LENGTH}`}
            fullWidth
          />

          <Box>
            <Typography sx={{ fontWeight: 700 }}>캠핑 스타일</Typography>
            <FormHelperText sx={{ mt: 0, mb: 1.5 }}>
              최대 {MAX_STYLES}개 · {styles.length}개 선택
            </FormHelperText>
            <Stack sx={{ gap: 2 }}>
              {TAG_GROUPS.map((group) => (
                <Box key={group.label}>
                  <Typography variant="caption" color="text.secondary" component="p" sx={{ mb: 0.75 }}>
                    {group.label}
                  </Typography>
                  <TagChips
                    tags={group.tags}
                    size="medium"
                    onSelect={toggleStyle}
                    selected={styles}
                  />
                </Box>
              ))}
            </Stack>
          </Box>

          {failure && (
            <Alert severity="error" role="alert" sx={{ borderRadius: 3 }}>
              {failure}
            </Alert>
          )}

          <Stack direction="row" sx={{ gap: 1.5, justifyContent: 'flex-end' }}>
            <Button onClick={() => navigate('/me')} color="inherit" size="large">
              취소
            </Button>
            <Button type="submit" variant="contained" size="large" disabled={!nicknameCheck.ok || saving} sx={{ px: 4 }}>
              {saving ? '저장하는 중…' : '저장'}
            </Button>
          </Stack>
        </Stack>
      </Card>
    </Container>
  )
}

export default ProfileEditPage
