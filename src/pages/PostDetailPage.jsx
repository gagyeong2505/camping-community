import { useEffect, useState } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined'
import LinkIcon from '@mui/icons-material/Link'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import AuthorChip from '../components/AuthorChip.jsx'
import BookmarkButton from '../components/BookmarkButton.jsx'
import CommentSection from '../components/CommentSection.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import ImageSlider from '../components/ImageSlider.jsx'
import LikeButton from '../components/LikeButton.jsx'
import PostCard from '../components/PostCard.jsx'
import TagChips from '../components/TagChips.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import useCommunity from '../hooks/useCommunity.js'
import useAuth from '../hooks/useAuth.js'
import { getCategory } from '../data/categories.js'
import { formatCount, formatDate } from '../utils/format.js'

function PostDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { posts, getPost, viewPost, deletePost, notify } = useCommunity()
  const { user } = useAuth()
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const post = getPost(id)
  const postId = post?.id

  useEffect(() => {
    if (postId) viewPost(postId)
  }, [postId, viewPost])

  if (!post) return <NotFoundPage message="글을 찾을 수 없어요. 삭제되었거나 주소가 잘못되었어요." />

  const category = getCategory(post.category)
  const mine = user?.id === post.authorId
  const related = posts.filter((item) => item.category === post.category && item.id !== post.id).slice(0, 3)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      notify('링크를 복사했어요')
    } catch {
      notify('링크를 복사하지 못했어요')
    }
  }

  return (
    <Container maxWidth="md" sx={{ pt: { xs: 3, md: 6 } }}>
      <Box component="article" aria-labelledby="post-title">
        <Chip
          component={RouterLink}
          to={`/posts?category=${category.slug}`}
          clickable
          label={category.label}
          size="small"
          sx={{ bgcolor: 'primary.light', color: 'primary.main', fontWeight: 700 }}
        />
        <Stack direction="row" sx={{ mt: 1.5, gap: 1, alignItems: 'flex-start' }}>
          <Typography id="post-title" variant="h1" sx={{ flex: 1, fontSize: { xs: '1.5rem', md: '2rem' } }}>
            {post.title}
          </Typography>
          <BookmarkButton postId={post.id} />
        </Stack>

        <Stack direction="row" sx={{ mt: 2, alignItems: 'center', gap: 1.5, flexWrap: 'wrap', color: 'text.secondary' }}>
          <AuthorChip user={post.author} size={32} />
          <Typography variant="body2">{formatDate(post.createdAt)}</Typography>
          <Typography variant="body2">조회 {formatCount(post.viewCount)}</Typography>
          {mine && (
            <>
              <IconButton onClick={(event) => setMenuAnchor(event.currentTarget)} aria-label="글 메뉴" aria-haspopup="menu" sx={{ ml: 'auto' }}>
                <MoreHorizIcon />
              </IconButton>
              <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
                <MenuItem component={RouterLink} to={`/posts/${post.id}/edit`}>
                  수정
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null)
                    setConfirmOpen(true)
                  }}
                  sx={{ color: 'error.main' }}
                >
                  삭제
                </MenuItem>
              </Menu>
            </>
          )}
        </Stack>

        {post.images.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <ImageSlider images={post.images} title={post.title} />
          </Box>
        )}

        {post.place && (
          <Typography color="text.secondary" sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PlaceOutlinedIcon fontSize="small" />
            {post.place}
          </Typography>
        )}
        <Box sx={{ mt: 3 }}>
          {post.content.split('\n\n').map((paragraph) => (
            <Typography key={paragraph.slice(0, 24)} sx={{ mb: 2, whiteSpace: 'pre-line', fontSize: '1.0625rem', lineHeight: 1.85 }}>
              {paragraph}
            </Typography>
          ))}
        </Box>
        {post.tags.length > 0 && <TagChips tags={post.tags} sx={{ mt: 3 }} />}

        <Stack
          direction="row"
          sx={{ mt: 4, py: 1, alignItems: 'center', gap: 0.5, borderTop: 1, borderBottom: 1, borderColor: 'divider', flexWrap: 'wrap' }}
        >
          <LikeButton type="post" id={post.id} count={post.likeCount} />
          <Button
            href="#comments"
            onClick={(event) => {
              event.preventDefault()
              document.getElementById('comments')?.scrollIntoView()
            }}
            color="inherit"
            startIcon={<ChatBubbleOutlineOutlinedIcon />}
            sx={{ color: 'text.secondary', fontWeight: 600 }}
            aria-label={`댓글 ${post.commentCount}개로 이동`}
          >
            {formatCount(post.commentCount)}
          </Button>
          <Box sx={{ flex: 1 }} />
          <BookmarkButton postId={post.id} />
          <Tooltip title="링크 복사">
            <IconButton onClick={copyLink} aria-label="링크 복사" sx={{ color: 'text.secondary' }}>
              <LinkIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>

      <Box sx={{ mt: 5 }}>
        <CommentSection key={post.id} postId={post.id} postAuthorId={post.authorId} />
      </Box>

      {related.length > 0 && (
        <Box component="section" aria-labelledby="related-title" sx={{ mt: 10 }}>
          <Divider sx={{ mb: 5 }} />
          <Typography id="related-title" variant="h2" sx={{ mb: 3 }}>
            {category.label}의 다른 이야기
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2 }}>
            {related.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </Box>
        </Box>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="글을 삭제할까요?"
        message="댓글과 답글도 함께 삭제돼요."
        confirmLabel="삭제"
        danger
        onConfirm={async () => {
          setConfirmOpen(false)
          if (!(await deletePost(post.id))) return
          notify('글을 삭제했어요')
          navigate('/posts', { replace: true })
        }}
        onClose={() => setConfirmOpen(false)}
      />
    </Container>
  )
}

export default PostDetailPage
