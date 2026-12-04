import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import ActivityStats from './ActivityStats.jsx'
import TagChips from './TagChips.jsx'
import UserAvatar from './UserAvatar.jsx'
import { formatDate } from '../utils/format.js'

// 공개 프로필과 마이페이지가 함께 쓰는 머리 영역. actions에 버튼을 넣는다.
function ProfileHeader({ user, stats, actions }) {
  return (
    <Box component="header" sx={{ bgcolor: 'sand.main', borderRadius: '20px', p: { xs: 3, md: 5 } }}>
      <Stack direction={{ xs: 'column', md: 'row' }} sx={{ gap: { xs: 3, md: 5 }, alignItems: { xs: 'flex-start', md: 'center' } }}>
        <Stack direction="row" sx={{ gap: { xs: 2, md: 3 }, alignItems: 'center', flex: 1, minWidth: 0 }}>
          <UserAvatar user={user} size={88} sx={{ border: 4, borderColor: 'background.paper', flexShrink: 0 }} />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, color: 'sand.contrastText' }}>
              {user.nickname}
            </Typography>
            {user.bio && (
              <Typography sx={{ mt: 0.5, color: 'sand.contrastText' }}>{user.bio}</Typography>
            )}
            <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
              <CalendarTodayOutlinedIcon sx={{ fontSize: 14 }} />
              {formatDate(user.joinedAt)} 가입
            </Typography>
            {user.styles.length > 0 && <TagChips tags={user.styles} sx={{ mt: 1.5 }} />}
          </Box>
        </Stack>
        <Stack sx={{ gap: 2, width: { xs: '100%', md: 'auto' }, alignItems: { md: 'flex-end' } }}>
          <ActivityStats stats={stats} />
          {actions && (
            <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
              {actions}
            </Stack>
          )}
        </Stack>
      </Stack>
    </Box>
  )
}

export default ProfileHeader
