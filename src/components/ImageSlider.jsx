import { useState } from 'react'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import SceneArt from './SceneArt.jsx'

const arrowSx = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  bgcolor: 'background.paper',
  boxShadow: 1,
  '&:hover': { bgcolor: 'background.paper' },
}

// 게시글 사진 슬라이드. 좌우 화살표 키로도 넘길 수 있다.
function ImageSlider({ images, title }) {
  const [index, setIndex] = useState(0)
  const count = images.length
  const go = (next) => setIndex((next + count) % count)

  return (
    <Box
      role="region"
      aria-roledescription="슬라이드"
      aria-label={`${title} 사진 ${count}장`}
      tabIndex={count > 1 ? 0 : undefined}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') go(index - 1)
        if (event.key === 'ArrowRight') go(index + 1)
      }}
      sx={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', aspectRatio: { xs: '4 / 3', md: '16 / 9' }, bgcolor: 'sand.main' }}
    >
      <SceneArt {...images[index]} label={`${title} 사진 ${index + 1}/${count}`} />
      {count > 1 && (
        <>
          <IconButton onClick={() => go(index - 1)} aria-label="이전 사진" sx={{ ...arrowSx, left: 12 }}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton onClick={() => go(index + 1)} aria-label="다음 사진" sx={{ ...arrowSx, right: 12 }}>
            <ChevronRightIcon />
          </IconButton>
          <Stack direction="row" sx={{ position: 'absolute', bottom: 12, left: 0, right: 0, justifyContent: 'center', gap: 0.75 }}>
            {images.map((image, dot) => (
              <Box
                key={`${image.seed}-${dot}`}
                component="button"
                type="button"
                onClick={() => setIndex(dot)}
                aria-label={`${dot + 1}번째 사진`}
                aria-current={dot === index ? 'true' : undefined}
                sx={{
                  width: dot === index ? 20 : 8,
                  height: 8,
                  p: 0,
                  border: 0,
                  borderRadius: 999,
                  cursor: 'pointer',
                  bgcolor: 'hero.text',
                  opacity: dot === index ? 1 : 0.6,
                  transition: 'width 0.2s, opacity 0.2s',
                }}
              />
            ))}
          </Stack>
        </>
      )}
    </Box>
  )
}

export default ImageSlider
