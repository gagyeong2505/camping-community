import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { formatCount } from '../utils/format.js'

// 글 / 댓글 / 받은 좋아요 3칸
function ActivityStats({ stats }) {
  const items = [
    { label: '글', value: stats.posts },
    { label: '댓글', value: stats.comments },
    { label: '받은 좋아요', value: stats.likes },
  ]

  return (
    <Box
      component="dl"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        m: 0,
        bgcolor: 'background.paper',
        borderRadius: 4,
        overflow: 'hidden',
        minWidth: { md: 320 },
      }}
    >
      {items.map((item, index) => (
        <Box
          key={item.label}
          sx={{ display: 'flex', flexDirection: 'column-reverse', textAlign: 'center', py: 2, px: 1, borderLeft: index ? 1 : 0, borderColor: 'divider' }}
        >
          <Typography component="dt" variant="caption" color="text.secondary">
            {item.label}
          </Typography>
          <Typography component="dd" variant="h2" sx={{ m: 0 }}>
            {formatCount(item.value)}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}

export default ActivityStats
