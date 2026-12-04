import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined'
import AuthorChip from './AuthorChip.jsx'
import SceneArt from './SceneArt.jsx'
import { getCategory } from '../data/categories.js'
import { excerpt, formatCount, formatRelative } from '../utils/format.js'

// 질문·꿀팁·자유처럼 글이 중심인 목록의 한 줄
function PostListItem({ post, showCategory = false, dense = false }) {
  const category = getCategory(post.category)
  const cover = post.images[0]

  return (
    <Box
      component="article"
      sx={{
        position: 'relative',
        display: 'flex',
        gap: 2,
        alignItems: 'center',
        py: dense ? 1.5 : 2.5,
        px: { xs: 0, sm: 1 },
        borderBottom: 1,
        borderColor: 'divider',
        transition: 'background-color 0.2s',
        '&:hover': { bgcolor: 'action.hover' },
      }}
    >
      <Stack sx={{ flex: 1, minWidth: 0, gap: 0.75 }}>
        {showCategory && (
          <Chip label={category.label} size="small" sx={{ alignSelf: 'flex-start', bgcolor: 'primary.light', color: 'primary.main', fontWeight: 600 }} />
        )}
        <Typography variant={dense ? 'body1' : 'h3'} component="h3" sx={{ fontWeight: 700 }} noWrap>
          <Link
            component={RouterLink}
            to={`/posts/${post.id}`}
            color="inherit"
            underline="none"
            sx={{ '&::after': { content: '""', position: 'absolute', inset: 0 } }}
          >
            {post.title}
          </Link>
        </Typography>
        {!dense && (
          <Typography variant="body2" color="text.secondary" noWrap>
            {excerpt(post.content)}
          </Typography>
        )}
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1.5, color: 'text.secondary', flexWrap: 'wrap' }}>
          <AuthorChip user={post.author} size={20} variant="caption" />
          <Typography variant="caption">{formatRelative(post.createdAt)}</Typography>
          {!dense && <Typography variant="caption">조회 {formatCount(post.viewCount)}</Typography>}
          {!dense && <Typography variant="caption">좋아요 {formatCount(post.likeCount)}</Typography>}
        </Stack>
      </Stack>

      {cover && !dense && (
        <Box sx={{ width: { xs: 72, sm: 96 }, aspectRatio: '1', borderRadius: 3, overflow: 'hidden', flexShrink: 0 }}>
          <SceneArt {...cover} label={`${post.title} 사진`} />
        </Box>
      )}
      <Stack
        sx={{
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 48,
          py: 0.75,
          borderRadius: 3,
          bgcolor: 'sand.main',
          color: 'sand.contrastText',
          flexShrink: 0,
        }}
        aria-label={`댓글 ${post.commentCount}개`}
      >
        <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 16 }} />
        <Typography variant="caption" sx={{ fontWeight: 700 }}>
          {formatCount(post.commentCount)}
        </Typography>
      </Stack>
    </Box>
  )
}

export default PostListItem
