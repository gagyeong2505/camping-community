import Avatar from '@mui/material/Avatar'

// 아바타가 없으면 닉네임 첫 글자 + 숲 초록 원형
function UserAvatar({ user, size = 32, src, sx }) {
  const image = src ?? user?.avatarUrl
  return (
    <Avatar
      src={image}
      alt={image ? `${user?.nickname} 프로필 사진` : undefined}
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        fontWeight: 700,
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        ...sx,
      }}
    >
      {user?.nickname?.[0]}
    </Avatar>
  )
}

export default UserAvatar
