import { Link as RouterLink } from 'react-router-dom'
import Fab from '@mui/material/Fab'
import EditIcon from '@mui/icons-material/Edit'

// 홈과 목록 오른쪽 아래에 떠 있는 글쓰기 버튼
function WriteFab() {
  return (
    <Fab
      component={RouterLink}
      to="/write"
      variant="extended"
      color="secondary"
      sx={{
        position: 'fixed',
        right: { xs: 16, md: 32 },
        bottom: { xs: 16, md: 32 },
        zIndex: 'speedDial',
        fontWeight: 700,
        gap: 1,
        boxShadow: 4,
      }}
    >
      <EditIcon fontSize="small" />
      글쓰기
    </Fab>
  )
}

export default WriteFab
