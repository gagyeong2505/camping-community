import { useEffect, useRef } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import CloseIcon from '@mui/icons-material/Close'
import Photo from './Photo.jsx'

export const MAX_IMAGES = 5

const smallButtonSx = {
  bgcolor: 'background.paper',
  boxShadow: 1,
  p: 0.25,
  '&:hover': { bgcolor: 'background.paper' },
}

// 사진 미리보기, 순서 변경, 삭제. 이미지는 새로 고른 파일 { src, file } 또는 기존 사진 { photo | url, fallback }
function ImageUploader({ images, onChange }) {
  const inputRef = useRef(null)
  const latest = useRef(images)

  useEffect(() => {
    latest.current = images
  }, [images])

  // 페이지를 떠나면 미리보기 URL을 정리한다.
  useEffect(
    () => () => latest.current.forEach((image) => image.src && URL.revokeObjectURL(image.src)),
    [],
  )

  const add = (files) => {
    const room = MAX_IMAGES - images.length
    const added = Array.from(files)
      .filter((file) => file.type.startsWith('image/'))
      .slice(0, room)
      .map((file) => ({ id: `${file.name}-${file.lastModified}-${Math.random()}`, src: URL.createObjectURL(file), name: file.name, file }))
    onChange([...images, ...added])
  }

  const move = (index, offset) => {
    const next = [...images]
    const [item] = next.splice(index, 1)
    next.splice(index + offset, 0, item)
    onChange(next)
  }

  const remove = (index) => {
    if (images[index].src) URL.revokeObjectURL(images[index].src)
    onChange(images.filter((_, i) => i !== index))
  }

  return (
    <Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(3, 1fr)', sm: 'repeat(6, 1fr)' }, gap: 1.5 }}>
        {images.map((image, index) => (
          <Box key={image.id} sx={{ position: 'relative', aspectRatio: '1', borderRadius: 3, overflow: 'hidden', bgcolor: 'sand.main' }}>
            {image.src ? (
              <Box component="img" src={image.src} alt={`첨부 사진 ${index + 1}`} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            ) : (
              <Photo image={image} alt={`첨부 사진 ${index + 1}`} sizes="160px" />
            )}
            {index === 0 && (
              <Typography
                variant="caption"
                sx={{ position: 'absolute', left: 6, top: 6, px: 1, borderRadius: 999, bgcolor: 'primary.main', color: 'primary.contrastText', fontWeight: 700 }}
              >
                대표
              </Typography>
            )}
            <IconButton size="small" onClick={() => remove(index)} aria-label={`사진 ${index + 1} 삭제`} sx={{ ...smallButtonSx, position: 'absolute', right: 6, top: 6 }}>
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <Stack direction="row" sx={{ position: 'absolute', bottom: 6, left: 6, right: 6, justifyContent: 'space-between' }}>
              <IconButton size="small" disabled={index === 0} onClick={() => move(index, -1)} aria-label={`사진 ${index + 1} 앞으로`} sx={{ ...smallButtonSx, visibility: index === 0 ? 'hidden' : 'visible' }}>
                <ChevronLeftIcon sx={{ fontSize: 16 }} />
              </IconButton>
              <IconButton
                size="small"
                disabled={index === images.length - 1}
                onClick={() => move(index, 1)}
                aria-label={`사진 ${index + 1} 뒤로`}
                sx={{ ...smallButtonSx, visibility: index === images.length - 1 ? 'hidden' : 'visible' }}
              >
                <ChevronRightIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Stack>
          </Box>
        ))}
        {images.length < MAX_IMAGES && (
          <ButtonBase
            onClick={() => inputRef.current?.click()}
            aria-label={`사진 추가 (${images.length}/${MAX_IMAGES})`}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              add(event.dataTransfer.files)
            }}
            sx={{
              aspectRatio: '1',
              borderRadius: 3,
              border: 2,
              borderStyle: 'dashed',
              borderColor: 'divider',
              color: 'text.secondary',
              flexDirection: 'column',
              gap: 0.5,
              transition: 'border-color 0.2s, color 0.2s',
              '&:hover, &.Mui-focusVisible': { borderColor: 'primary.main', color: 'primary.main' },
            }}
          >
            <AddPhotoAlternateOutlinedIcon />
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              {images.length}/{MAX_IMAGES}
            </Typography>
          </ButtonBase>
        )}
      </Box>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(event) => {
          add(event.target.files)
          event.target.value = ''
        }}
      />
    </Box>
  )
}

export default ImageUploader
