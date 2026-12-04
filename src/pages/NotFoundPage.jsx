import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Photo from '../components/Photo.jsx'
import { PHOTOS } from '../data/photos.js'

const image = { photo: PHOTOS.nightFire, fallback: { scene: 'mountain', time: 'night', subject: 'fire', seed: 404 } }

function NotFoundPage({ title = '길을 잃었어요', message = '찾으시는 페이지가 없어요. 모닥불로 돌아가 볼까요?' }) {
  return (
    <Container maxWidth="sm" sx={{ pt: { xs: 6, md: 10 }, textAlign: 'center' }}>
      <Box sx={{ width: 220, height: 160, mx: 'auto', borderRadius: '20px', overflow: 'hidden' }}>
        <Photo image={image} alt="" sizes="220px" />
      </Box>
      <Typography variant="h1" sx={{ mt: 4 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1.5 }}>
        {message}
      </Typography>
      <Button component={RouterLink} to="/" variant="contained" size="large" sx={{ mt: 4 }}>
        홈으로
      </Button>
    </Container>
  )
}

export default NotFoundPage
