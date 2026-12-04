import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

// 섹션 제목 + 오른쪽 "전체 보기" 링크
function SectionHeader({ eyebrow, title, to, linkLabel = '전체 보기', id }) {
  return (
    <Stack direction="row" sx={{ alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mb: 3 }}>
      <div>
        {eyebrow && (
          <Typography variant="overline" color="primary" component="p">
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h2" id={id}>
          {title}
        </Typography>
      </div>
      {to && (
        <Button component={RouterLink} to={to} endIcon={<ArrowForwardIcon />} color="inherit" sx={{ flexShrink: 0, color: 'text.secondary' }}>
          {linkLabel}
        </Button>
      )}
    </Stack>
  )
}

export default SectionHeader
