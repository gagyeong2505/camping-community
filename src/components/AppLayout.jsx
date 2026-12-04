import { useEffect } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AppHeader from './AppHeader.jsx'
import WriteFab from './WriteFab.jsx'
import { CATEGORIES } from '../data/categories.js'
import { UNSPLASH_URL } from '../data/photos.js'

// 헤더, 본문, 푸터. 홈과 목록에만 떠 있는 글쓰기 버튼을 둔다.
function AppLayout() {
  const { pathname } = useLocation()
  const showFab = pathname === '/' || pathname === '/posts'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100svh' }}>
      <AppHeader />
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Box component="footer" sx={{ mt: { xs: 8, md: 12 }, borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Container maxWidth="lg" sx={{ py: 5, pb: showFab ? 12 : 5 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} sx={{ gap: 3, justifyContent: 'space-between' }}>
            <Box>
              <Typography sx={{ fontFamily: '"Nanum Myeongjo", serif', fontWeight: 700, fontSize: '1.25rem' }}>
                모닥불
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                캠퍼들이 모여 이야기를 나누는 곳
              </Typography>
            </Box>
            <Stack component="nav" aria-label="푸터 카테고리" direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 2 }}>
              {CATEGORIES.map((category) => (
                <Link key={category.slug} component={RouterLink} to={`/posts?category=${category.slug}`} color="text.secondary" variant="body2">
                  {category.label}
                </Link>
              ))}
            </Stack>
          </Stack>
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 4 }}>
            디자인 초안 · 게시글과 회원은 모두 예시 데이터예요. 사진:{' '}
            <Link href={UNSPLASH_URL} target="_blank" rel="noopener noreferrer" color="inherit" underline="always">
              Unsplash
            </Link>
            {' '}(작가는 각 글의 사진 아래에 적었어요)
          </Typography>
        </Container>
      </Box>
      {showFab && <WriteFab />}
    </Box>
  )
}

export default AppLayout
