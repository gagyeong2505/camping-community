import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import UserAvatar from './UserAvatar.jsx'
import { profilePath } from '../utils/format.js'

// 작성자 아바타 + 닉네임. 누르면 공개 프로필로 간다.
function AuthorChip({ user, size = 24, variant = 'body2', showAvatar = true, children }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, minWidth: 0, position: 'relative', zIndex: 1 }}>
      <Link
        component={RouterLink}
        to={profilePath(user.nickname)}
        color="inherit"
        variant={variant}
        sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, fontWeight: 600, minWidth: 0 }}
      >
        {showAvatar && <UserAvatar user={user} size={size} />}
        <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {user.nickname}
        </Box>
      </Link>
      {children}
    </Box>
  )
}

export default AuthorChip
