import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { formatRelative } from '../utils/format.js'

// 프로필의 댓글 탭: 댓글 내용 + 원글 제목 링크
function UserCommentList({ comments, empty = '아직 남긴 댓글이 없어요.' }) {
  if (comments.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ py: 8, textAlign: 'center' }}>
        {empty}
      </Typography>
    )
  }

  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, borderTop: 1, borderColor: 'divider' }}>
      {comments.map((comment) => (
        <Box component="li" key={comment.id} sx={{ py: 2.5, borderBottom: 1, borderColor: 'divider' }}>
          <Typography sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{comment.content}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            <Link component={RouterLink} to={`/posts/${comment.postId}`} color="primary" sx={{ fontWeight: 600 }}>
              {comment.post?.title}
            </Link>
            {' · '}
            {formatRelative(comment.createdAt)} · 좋아요 {comment.likeCount}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}

export default UserCommentList
