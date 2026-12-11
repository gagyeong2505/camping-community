import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

// 디자인 초안임을 알리고, 실제로 동작하는 범위를 알려 주는 띠
function DraftBar() {
  return (
    <Box sx={{ bgcolor: 'sand.main', color: 'sand.contrastText' }}>
      <Container maxWidth="lg" sx={{ py: 0.75 }}>
        <Typography variant="caption">
          <Box component="strong" sx={{ fontWeight: 700 }}>
            디자인 초안
          </Box>
          {' · 로그인과 회원가입은 실제로 동작해요. 글·댓글·좋아요는 저장되지 않아요.'}
        </Typography>
      </Container>
    </Box>
  )
}

export default DraftBar
