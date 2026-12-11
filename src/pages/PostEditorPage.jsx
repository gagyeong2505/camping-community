import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Autocomplete from '@mui/material/Autocomplete'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import FormHelperText from '@mui/material/FormHelperText'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import ImageUploader from '../components/ImageUploader.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import useCommunity from '../hooks/useCommunity.js'
import useAuth from '../hooks/useAuth.js'
import { ALL_TAGS, CATEGORIES } from '../data/categories.js'

const MAX_TAGS = 5

function validate({ category, title, content }) {
  const errors = {}
  if (!category) errors.category = '카테고리를 골라 주세요.'
  if (title.trim().length < 2 || title.trim().length > 80) errors.title = '제목은 2~80자로 써 주세요.'
  if (content.trim().length < 10) errors.content = '본문은 10자 이상 써 주세요.'
  return errors
}

function Field({ label, htmlFor, children, optional }) {
  return (
    <Box>
      <Typography component={htmlFor ? 'label' : 'p'} htmlFor={htmlFor} sx={{ display: 'block', fontWeight: 700, mb: 1 }}>
        {label}
        {optional && (
          <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: 1 }}>
            {optional}
          </Typography>
        )}
      </Typography>
      {children}
    </Box>
  )
}

function PostEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPost, createPost, updatePost, notify } = useCommunity()
  const { user } = useAuth()
  const original = id ? getPost(id) : null

  const [form, setForm] = useState(() => ({
    category: original?.category ?? '',
    title: original?.title ?? '',
    content: original?.content ?? '',
    images: (original?.images ?? []).map((image, index) => ({ ...image, id: `scene-${index}` })),
    tags: original?.tags ?? [],
  }))
  const [errors, setErrors] = useState({})
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const dirty = Boolean(form.title || form.content || form.images.length) && !original && !saving

  // 작성 중에 창을 닫거나 새로고침하면 브라우저 확인을 띄운다.
  useEffect(() => {
    if (!dirty) return undefined
    const warn = (event) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  if (id && !original) return <NotFoundPage message="수정할 글을 찾을 수 없어요." />
  if (original && original.authorId !== user.id) {
    return <NotFoundPage title="수정할 수 없어요" message="본인이 쓴 글만 수정할 수 있어요." />
  }

  const set = (key) => (value) => {
    setForm((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const addTag = (tag) => {
    if (form.tags.includes(tag) || form.tags.length >= MAX_TAGS) return
    set('tags')([...form.tags, tag])
  }

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(`field-${Object.keys(nextErrors)[0]}`)?.focus()
      return
    }
    setSaving(true)
    const savedId = original ? await updatePost(original.id, form) : await createPost(form)
    setSaving(false)
    if (!savedId) return
    notify(original ? '글을 수정했어요' : '글을 올렸어요')
    navigate(`/posts/${savedId}`, { replace: !original })
  }

  const cancel = () => {
    if (dirty) setLeaveOpen(true)
    else navigate(-1)
  }

  return (
    <Container maxWidth="md" sx={{ pt: { xs: 4, md: 6 } }}>
      <Typography variant="h1">{original ? '글 수정' : '글쓰기'}</Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>
        캠핑 이야기를 들려주세요. 사진과 태그가 있으면 더 많은 캠퍼가 찾아와요.
      </Typography>

      <Stack component="form" noValidate onSubmit={submit} sx={{ mt: 4, gap: 4 }}>
        <Field label="카테고리">
          <ToggleButtonGroup
            id="field-category"
            tabIndex={-1}
            exclusive
            value={form.category}
            onChange={(_, next) => next && set('category')(next)}
            aria-label="카테고리"
            sx={{
              flexWrap: 'wrap',
              gap: 1,
              '& .MuiToggleButton-root': {
                border: 1,
                borderColor: 'divider',
                borderRadius: '999px !important',
                px: 2,
                py: 0.75,
                fontWeight: 600,
                ml: '0 !important',
              },
              '& .Mui-selected': { bgcolor: 'primary.main !important', color: 'primary.contrastText !important', borderColor: 'primary.main' },
            }}
          >
            {CATEGORIES.map((category) => (
              <ToggleButton key={category.slug} value={category.slug}>
                {category.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          {errors.category && <FormHelperText error>{errors.category}</FormHelperText>}
        </Field>

        <Field label="제목" htmlFor="field-title">
          <TextField
            id="field-title"
            fullWidth
            value={form.title}
            onChange={(event) => set('title')(event.target.value)}
            placeholder="예) 가평 ○○캠핑장 1박 후기"
            error={Boolean(errors.title)}
            helperText={errors.title ?? `${form.title.length} / 80`}
            slotProps={{ htmlInput: { maxLength: 80 } }}
          />
        </Field>

        <Field label="본문" htmlFor="field-content">
          <TextField
            id="field-content"
            fullWidth
            multiline
            minRows={10}
            value={form.content}
            onChange={(event) => set('content')(event.target.value)}
            placeholder="어디에서, 누구와, 어떤 캠핑을 했나요?"
            error={Boolean(errors.content)}
            helperText={errors.content ?? '10자 이상 써 주세요.'}
          />
        </Field>

        <Field label="사진" optional="최대 5장 · 첫 번째 사진이 대표 사진이에요">
          <ImageUploader images={form.images} onChange={set('images')} />
        </Field>

        <Field label="태그" htmlFor="field-tags" optional={`최대 ${MAX_TAGS}개 · 직접 입력하고 Enter`}>
          <Autocomplete
            multiple
            freeSolo
            id="field-tags"
            options={ALL_TAGS}
            value={form.tags}
            onChange={(_, next) => set('tags')(next.map((tag) => tag.replace(/^#/, '').trim()).filter(Boolean).slice(0, MAX_TAGS))}
            renderValue={(value, getItemProps) =>
              value.map((tag, index) => {
                const { key, ...itemProps } = getItemProps({ index })
                return <Chip key={key} label={`#${tag}`} size="small" {...itemProps} />
              })
            }
            renderInput={(params) => <TextField {...params} placeholder={form.tags.length < MAX_TAGS ? '#태그' : ''} />}
          />
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1.5, mb: 1 }}>
            추천 태그
          </Typography>
          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
            {ALL_TAGS.filter((tag) => !form.tags.includes(tag)).map((tag) => (
              <Chip
                key={tag}
                label={`#${tag}`}
                size="small"
                onClick={() => addTag(tag)}
                disabled={form.tags.length >= MAX_TAGS}
                sx={{ bgcolor: 'sand.main', color: 'sand.contrastText' }}
              />
            ))}
          </Stack>
        </Field>

        <Stack direction="row" sx={{ gap: 1.5, justifyContent: 'flex-end', pt: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={cancel} color="inherit" size="large" disabled={saving}>
            취소
          </Button>
          <Button type="submit" variant="contained" color="secondary" size="large" disabled={saving} sx={{ px: 4 }}>
            {saving ? '저장하는 중…' : original ? '수정 완료' : '등록'}
          </Button>
        </Stack>
      </Stack>

      <ConfirmDialog
        open={leaveOpen}
        title="작성을 그만둘까요?"
        message="지금까지 쓴 내용이 사라져요."
        confirmLabel="나가기"
        danger
        onConfirm={() => navigate(-1)}
        onClose={() => setLeaveOpen(false)}
      />
    </Container>
  )
}

export default PostEditorPage
