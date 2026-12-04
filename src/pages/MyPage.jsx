import { useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import PostGrid from '../components/PostGrid.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import UserCommentList from '../components/UserCommentList.jsx'
import useCommunity from '../hooks/useCommunity.js'
import useMockAuth from '../hooks/useMockAuth.js'
import { CATEGORIES } from '../data/categories.js'
import { profilePath } from '../utils/format.js'

const TABS = ['posts', 'comments', 'saved']

function SavedPosts({ posts }) {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? posts : posts.filter((post) => post.category === filter)
  const used = CATEGORIES.filter((category) => posts.some((post) => post.category === category.slug))

  return (
    <>
      <Stack direction="row" sx={{ alignItems: 'center', gap: 1, mb: 3, flexWrap: 'wrap' }}>
        <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mr: 1 }}>
          <LockOutlinedIcon sx={{ fontSize: 16 }} />
          나만 볼 수 있어요
        </Typography>
        {[{ slug: 'all', label: '전체' }, ...used].map((category) => (
          <Button
            key={category.slug}
            size="small"
            variant={filter === category.slug ? 'contained' : 'outlined'}
            onClick={() => setFilter(category.slug)}
            aria-pressed={filter === category.slug}
          >
            {category.label}
          </Button>
        ))}
      </Stack>
      <PostGrid key={filter} posts={filtered} empty="저장한 글이 없어요. 마음에 드는 글의 북마크를 눌러 보세요." />
    </>
  )
}

// 마이페이지: 공개 프로필과 같은 머리 + 내 글 / 내 댓글 / 저장한 글
function MyPage() {
  const { user } = useMockAuth()
  const { posts, bookmarkedPosts, getUserComments, getUserStats } = useCommunity()
  const [params, setParams] = useSearchParams()
  const tab = TABS.includes(params.get('tab')) ? params.get('tab') : 'posts'
  const own = posts.filter((post) => post.authorId === user.id)

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 6 } }}>
      <ProfileHeader
        user={user}
        stats={getUserStats(user.id)}
        actions={
          <>
            <Button component={RouterLink} to="/me/edit" variant="contained" startIcon={<EditOutlinedIcon />}>
              프로필 편집
            </Button>
            <Button
              component={RouterLink}
              to={profilePath(user.nickname)}
              variant="outlined"
              startIcon={<PersonOutlineOutlinedIcon />}
              sx={{ bgcolor: 'background.paper' }}
            >
              내 공개 프로필 보기
            </Button>
          </>
        }
      />
      <Tabs
        value={tab}
        onChange={(_, next) => setParams(next === 'posts' ? {} : { tab: next }, { replace: true })}
        aria-label="내 활동"
        variant="scrollable"
        sx={{ mt: 4, mb: 3, borderBottom: 1, borderColor: 'divider', '& .MuiTab-root': { fontWeight: 600, minHeight: 48 } }}
      >
        <Tab label={`내 글 ${own.length}`} value="posts" />
        <Tab label="내 댓글" value="comments" />
        <Tab label={`저장한 글 ${bookmarkedPosts.length}`} value="saved" icon={<LockOutlinedIcon sx={{ fontSize: 16 }} />} iconPosition="start" />
      </Tabs>
      <Box role="tabpanel">
        {tab === 'posts' && <PostGrid posts={own} />}
        {tab === 'comments' && <UserCommentList comments={getUserComments(user.id)} />}
        {tab === 'saved' && <SavedPosts posts={bookmarkedPosts} />}
      </Box>
    </Container>
  )
}

export default MyPage
