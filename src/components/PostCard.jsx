import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import AuthorChip from './AuthorChip.jsx'
import BookmarkButton from './BookmarkButton.jsx'
import Photo from './Photo.jsx'
import { getCategory } from '../data/categories.js'
import { excerpt, formatCount } from '../utils/format.js'

const clamp = (lines) => ({
  display: '-webkit-box',
  WebkitLineClamp: lines,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})

// 사진 카드. 제목 링크가 카드 전체를 덮고, 저장·작성자 링크는 그 위에 올라온다.
function PostCard({ post }) {
  const category = getCategory(post.category)
  const CategoryIcon = category.icon
  const cover = post.images[0]

  return (
    <Card
      component="article"
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '20px',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        '&:hover': { borderColor: 'primary.main', boxShadow: 2 },
        '&:hover .post-card-cover > *': { transform: 'scale(1.04)' },
        '&:focus-within': { borderColor: 'primary.main' },
      }}
    >
      <Box className="post-card-cover" sx={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', bgcolor: 'sand.main' }}>
        {cover ? (
          <Photo image={cover} sizes="(min-width: 900px) 380px, (min-width: 600px) 50vw, 100vw" sx={{ transition: 'transform 0.6s' }} />
        ) : (
          <Stack sx={{ height: '100%', p: 2.5, justifyContent: 'space-between', color: 'sand.contrastText' }}>
            <CategoryIcon sx={{ fontSize: 32, color: 'primary.main' }} />
            <Typography variant="body2" sx={clamp(4)}>
              {excerpt(post.content, 120)}
            </Typography>
          </Stack>
        )}
        <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
          <BookmarkButton postId={post.id} overlay size="small" />
        </Box>
      </Box>

      <Stack sx={{ p: 2, gap: 1, flex: 1 }}>
        <Typography variant="overline" color="primary" component="p">
          {category.label}
        </Typography>
        <Typography variant="h3" component="h3" sx={clamp(2)}>
          <Link
            component={RouterLink}
            to={`/posts/${post.id}`}
            color="inherit"
            underline="none"
            sx={{ '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: '20px' } }}
          >
            {post.title}
          </Link>
        </Typography>
        {post.place && (
          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PlaceOutlinedIcon sx={{ fontSize: 16 }} />
            {post.place}
          </Typography>
        )}
        <Stack direction="row" sx={{ mt: 'auto', pt: 1, alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <AuthorChip user={post.author} size={22} />
          <Stack direction="row" sx={{ gap: 1.5, color: 'text.secondary', flexShrink: 0 }}>
            <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }} aria-label={`좋아요 ${post.likeCount}개`}>
              <FavoriteBorderIcon sx={{ fontSize: 16 }} />
              {formatCount(post.likeCount)}
            </Typography>
            <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }} aria-label={`댓글 ${post.commentCount}개`}>
              <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 16 }} />
              {formatCount(post.commentCount)}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Card>
  )
}

export default PostCard
