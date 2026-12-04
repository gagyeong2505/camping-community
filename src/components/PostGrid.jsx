import { useState } from 'react'
import Box from '@mui/material/Box'
import Pagination from '@mui/material/Pagination'
import Typography from '@mui/material/Typography'
import PostCard from './PostCard.jsx'

const PAGE_SIZE = 6

// 프로필·마이페이지의 카드 그리드(페이지 나눔 포함)
function PostGrid({ posts, empty = '아직 쓴 글이 없어요.' }) {
  const [page, setPage] = useState(1)
  const pageCount = Math.ceil(posts.length / PAGE_SIZE)
  const current = Math.min(page, Math.max(pageCount, 1))

  if (posts.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ py: 8, textAlign: 'center' }}>
        {empty}
      </Typography>
    )
  }

  return (
    <>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
        {posts.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </Box>
      {pageCount > 1 && (
        <Pagination count={pageCount} page={current} onChange={(_, next) => setPage(next)} shape="rounded" sx={{ mt: 4, display: 'flex', justifyContent: 'center' }} />
      )}
    </>
  )
}

export default PostGrid
