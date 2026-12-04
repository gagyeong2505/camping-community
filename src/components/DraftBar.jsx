import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import useMockAuth from '../hooks/useMockAuth.js'

// 디자인 초안임을 알리고, 비회원/회원 화면을 바꿔 볼 수 있는 띠
function DraftBar() {
  const { isMember, signIn, signOut } = useMockAuth()

  return (
    <Box sx={{ bgcolor: 'sand.main', color: 'sand.contrastText' }}>
      <Container
        maxWidth="lg"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 0.75 }}
      >
        <Typography variant="caption" sx={{ minWidth: 0 }}>
          <Box component="strong" sx={{ fontWeight: 700 }}>
            디자인 초안
          </Box>
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            {' · 로그인과 저장은 동작하지 않아요. 화면 확인용 보기 전환 →'}
          </Box>
        </Typography>
        <ToggleButtonGroup
          size="small"
          exclusive
          value={isMember ? 'member' : 'guest'}
          onChange={(_, next) => {
            if (next === 'member') signIn()
            if (next === 'guest') signOut()
          }}
          aria-label="보기 전환"
          sx={{
            '& .MuiToggleButton-root': { py: 0.25, px: 1.25, fontSize: '0.75rem', fontWeight: 600, borderRadius: 999, border: 0 },
            '& .Mui-selected': { bgcolor: 'background.paper !important', boxShadow: 1 },
            bgcolor: 'divider',
            borderRadius: 999,
            p: 0.25,
          }}
        >
          <ToggleButton value="guest">비회원</ToggleButton>
          <ToggleButton value="member">회원</ToggleButton>
        </ToggleButtonGroup>
      </Container>
    </Box>
  )
}

export default DraftBar
