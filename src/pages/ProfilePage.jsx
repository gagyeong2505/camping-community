import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import PostGrid from '../components/PostGrid.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import UserCommentList from '../components/UserCommentList.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import useCommunity from '../hooks/useCommunity.js'
import useAuth from '../hooks/useAuth.js'
import { getUserByNickname } from '../data/users.js'

// 공개 프로필: 이메일, 저장한 글, 좋아요 누른 글은 보여 주지 않는다.
function ProfilePage() {
  const { nickname } = useParams()
  const [params, setParams] = useSearchParams()
  const { posts, getUserComments, getUserStats } = useCommunity()
  const { user: me } = useAuth()
  const user = getUserByNickname(nickname) ?? (me?.nickname === nickname ? me : undefined)
  const tab = params.get('tab') === 'comments' ? 'comments' : 'posts'

  if (!user) return <NotFoundPage title="찾을 수 없는 캠퍼예요" message="닉네임이 바뀌었거나 없는 회원이에요." />

  const own = posts.filter((post) => post.authorId === user.id)

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 6 } }}>
      <ProfileHeader
        user={user}
        stats={getUserStats(user.id)}
        actions={
          me?.id === user.id && (
            <Button component={RouterLink} to="/me/edit" variant="outlined" startIcon={<EditOutlinedIcon />} sx={{ bgcolor: 'background.paper' }}>
              프로필 편집
            </Button>
          )
        }
      />
      <Tabs
        value={tab}
        onChange={(_, next) => setParams(next === 'posts' ? {} : { tab: next }, { replace: true })}
        aria-label="프로필 활동"
        sx={{ mt: 4, mb: 3, borderBottom: 1, borderColor: 'divider', '& .MuiTab-root': { fontWeight: 600 } }}
      >
        <Tab label={`작성한 글 ${own.length}`} value="posts" />
        <Tab label="댓글" value="comments" />
      </Tabs>
      <Box role="tabpanel">
        {tab === 'posts' ? <PostGrid key={user.id} posts={own} /> : <UserCommentList comments={getUserComments(user.id)} />}
      </Box>
    </Container>
  )
}

export default ProfilePage
