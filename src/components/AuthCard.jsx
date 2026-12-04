import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'

// 로그인·회원가입 화면의 가운데 카드
function AuthCard({ title, subtitle, children, footer }) {
  return (
    <Container maxWidth="xs" sx={{ pt: { xs: 4, md: 8 } }}>
      <Card sx={{ p: { xs: 3, sm: 4 }, borderRadius: '20px' }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Link component={RouterLink} to="/" aria-label="모닥불 홈" sx={{ display: 'inline-flex', color: 'secondary.light' }}>
            <LocalFireDepartmentIcon sx={{ fontSize: 40 }} />
          </Link>
          <Typography variant="h2" component="h1" sx={{ mt: 1 }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        {children}
      </Card>
      {footer && (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 3 }}>
          {footer}
        </Typography>
      )}
    </Container>
  )
}

export default AuthCard
