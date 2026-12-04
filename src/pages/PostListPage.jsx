import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import InputAdornment from '@mui/material/InputAdornment'
import Pagination from '@mui/material/Pagination'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import SearchIcon from '@mui/icons-material/Search'
import CategoryTabs from '../components/CategoryTabs.jsx'
import PostCard from '../components/PostCard.jsx'
import PostListItem from '../components/PostListItem.jsx'
import Reveal from '../components/Reveal.jsx'
import TagChips from '../components/TagChips.jsx'
import useCommunity from '../hooks/useCommunity.js'
import { getCategory, POPULAR_TAGS } from '../data/categories.js'

const PAGE_SIZE = { grid: 9, list: 10 }

// 인기순 = 좋아요 수 + 댓글 수
const popularity = (post) => post.likeCount + post.commentCount

function PostListPage() {
  const { posts } = useCommunity()
  const [params, setParams] = useSearchParams()
  const categorySlug = params.get('category') ?? 'all'
  const tag = params.get('tag')
  const query = params.get('q') ?? ''
  const sort = params.get('sort') === 'popular' ? 'popular' : 'latest'
  const page = Math.max(1, Number(params.get('page')) || 1)
  const [keyword, setKeyword] = useState(query)
  const [prevQuery, setPrevQuery] = useState(query)

  // 헤더 검색으로 q가 바뀌면 입력칸도 맞춘다.
  if (query !== prevQuery) {
    setPrevQuery(query)
    setKeyword(query)
  }

  const category = getCategory(categorySlug)
  const layout = category?.layout ?? 'grid'

  // 필터를 바꾸면 첫 페이지로 돌아간다.
  const update = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      if (value === null || value === undefined || value === '') next.delete(key)
      else next.set(key, value)
    })
    if (!('page' in changes)) next.delete('page')
    setParams(next)
  }

  const lowered = query.toLowerCase()
  const filtered = posts
    .filter((post) => !category || post.category === category.slug)
    .filter((post) => !tag || post.tags.includes(tag))
    .filter(
      (post) =>
        !query ||
        post.title.toLowerCase().includes(lowered) ||
        post.content.toLowerCase().includes(lowered) ||
        post.tags.some((item) => item.includes(query)),
    )
    .sort((a, b) => (sort === 'popular' ? popularity(b) - popularity(a) : b.createdAt.localeCompare(a.createdAt)))

  const pageSize = PAGE_SIZE[layout]
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)

  const title = query ? `'${query}' 검색 결과` : tag ? `#${tag}` : (category?.label ?? '전체 글')

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 } }}>
      <Typography variant="overline" color="primary" component="p">
        {category ? category.desc : '모닥불의 모든 이야기'}
      </Typography>
      <Typography variant="h1">{title}</Typography>

      <Box sx={{ mt: 3 }}>
        <CategoryTabs value={categorySlug} onChange={(slug) => update({ category: slug === 'all' ? null : slug })} />
      </Box>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={{ mt: 3, gap: 2, alignItems: { xs: 'stretch', md: 'center' }, justifyContent: 'space-between' }}
      >
        <Box
          component="form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            update({ q: keyword.trim() })
          }}
          sx={{ flex: 1, maxWidth: { md: 420 } }}
        >
          <TextField
            size="small"
            fullWidth
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="제목, 본문, 태그 검색"
            slotProps={{
              htmlInput: { 'aria-label': '글 검색' },
              input: {
                sx: { borderRadius: 999 },
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={sort}
          onChange={(_, next) => next && update({ sort: next === 'popular' ? 'popular' : null })}
          aria-label="정렬"
          sx={{ alignSelf: { xs: 'flex-start', md: 'center' }, '& .MuiToggleButton-root': { px: 2, fontWeight: 600 } }}
        >
          <ToggleButton value="latest">최신순</ToggleButton>
          <ToggleButton value="popular">인기순</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <Box sx={{ mt: 2 }}>
        <TagChips tags={POPULAR_TAGS} selected={tag} onSelect={(next) => update({ tag: next === tag ? null : next })} />
      </Box>

      {(tag || query) && (
        <Stack direction="row" sx={{ mt: 2, gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography variant="body2" color="text.secondary">
            적용된 필터
          </Typography>
          {tag && <Chip label={`#${tag}`} onDelete={() => update({ tag: null })} size="small" />}
          {query && <Chip label={`검색: ${query}`} onDelete={() => update({ q: null })} size="small" />}
        </Stack>
      )}

      <Typography variant="body2" color="text.secondary" sx={{ mt: 3, mb: 2 }} aria-live="polite">
        글 {filtered.length}개
      </Typography>

      {visible.length === 0 ? (
        <Box sx={{ py: 10, textAlign: 'center', bgcolor: 'sand.main', borderRadius: 4 }}>
          <Typography variant="h3" component="p">
            아직 이런 이야기가 없어요
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            다른 태그를 고르거나, 첫 이야기를 남겨 보세요.
          </Typography>
          <Button onClick={() => setParams({})} variant="outlined" sx={{ mt: 3 }}>
            필터 초기화
          </Button>
        </Box>
      ) : layout === 'grid' ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          {visible.map((post, index) => (
            <Reveal key={post.id} delay={(index % 3) * 0.08}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </Box>
      ) : (
        <Box sx={{ borderTop: 1, borderColor: 'divider' }}>
          {visible.map((post) => (
            <PostListItem key={post.id} post={post} />
          ))}
        </Box>
      )}

      {pageCount > 1 && (
        <Pagination
          count={pageCount}
          page={Math.min(page, pageCount)}
          onChange={(_, next) => {
            update({ page: next > 1 ? next : null })
            window.scrollTo({ top: 0 })
          }}
          shape="rounded"
          sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}
        />
      )}
    </Container>
  )
}

export default PostListPage
