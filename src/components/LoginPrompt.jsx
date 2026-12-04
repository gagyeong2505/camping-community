import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import Typography from '@mui/material/Typography'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'

// 비회원이 좋아요·저장·댓글을 누를 때 띄우는 로그인 안내
function LoginPrompt({ open, message, onClose, onLogin }) {
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="login-prompt-title" maxWidth="xs" fullWidth>
      <DialogContent sx={{ textAlign: 'center', pt: 4 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            mx: 'auto',
            mb: 2,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            bgcolor: 'sand.main',
            color: 'secondary.light',
          }}
        >
          <LocalFireDepartmentIcon />
        </Box>
        <Typography id="login-prompt-title" variant="h3" component="h2" gutterBottom>
          로그인이 필요해요
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {message || '모닥불에 함께하려면 로그인해 주세요.'}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={onClose} color="inherit" fullWidth>
          다음에 할게요
        </Button>
        <Button onClick={onLogin} variant="contained" fullWidth>
          로그인
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default LoginPrompt
