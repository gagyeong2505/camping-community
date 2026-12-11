import { useState } from 'react'
import Box from '@mui/material/Box'
import SceneArt from './SceneArt.jsx'
import { photoUrl } from '../data/photos.js'

const WIDTHS = [400, 640, 960, 1280, 1920]

// Unsplash 사진 또는 회원이 올린 사진. 불러오지 못하면 일러스트로 대신한다.
// image는 { photo, fallback } 또는 { url, fallback } 형태이고, alt를 비우면 장식용 사진으로 다룬다.
function Photo({ image, alt, sizes = '100vw', priority = false, position = 'center', sx }) {
  const [failed, setFailed] = useState(false)
  const label = alt ?? image.photo?.alt ?? ''

  if ((!image.photo && !image.url) || failed) {
    return <SceneArt {...image.fallback} label={label} align={position === 'bottom' ? 'bottom' : 'center'} sx={sx} />
  }

  return (
    <Box
      component="img"
      src={image.photo ? photoUrl(image.photo, 960) : image.url}
      srcSet={image.photo ? WIDTHS.map((width) => `${photoUrl(image.photo, width)} ${width}w`).join(', ') : undefined}
      sizes={image.photo ? sizes : undefined}
      alt={label}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onError={() => setFailed(true)}
      sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, ...sx }}
    />
  )
}

export default Photo
