import { useRef, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import useCommunity from '../hooks/useCommunity.js'
import { CATEGORIES } from '../data/categories.js'
import { easeOut, fadeUp, reducedMotion } from '../animations.js'
import { formatRelative } from '../utils/format.js'

const CIRCLE = 148
const MAX_POSTS = 6

const clamp = (lines) => ({
  display: '-webkit-box',
  WebkitLineClamp: lines,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})

// 홈 카테고리 섹션: 겹친 원형 탭(모바일은 알약형 탭)으로 고르고, 그 카테고리의 최신 글을 카드로 보여 준다.
function CategoryShowcase({ initial = 'review' }) {
  const { posts } = useCommunity()
  const [selected, setSelected] = useState(initial)
  const tabRefs = useRef([])
  const category = CATEGORIES.find((item) => item.slug === selected)
  const CategoryIcon = category.icon
  const items = posts.filter((post) => post.category === selected).slice(0, MAX_POSTS)

  // 좌우 화살표, Home, End로 탭을 옮긴다.
  const moveFocus = (event, index) => {
    const last = CATEGORIES.length - 1
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(CATEGORIES[next].slug)
    tabRefs.current[next]?.focus()
  }

  return (
    <Box component="section" aria-labelledby="categories-title" sx={{ bgcolor: 'sand.main', py: { xs: 7, md: 11 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: { xs: 'flex-start', md: 'center', lg: 'center' },
            justifyContent: 'space-between',
            gap: { xs: 3, md: 5 },
          }}
        >
          <Box sx={{ alignSelf: { md: 'flex-start', lg: 'center' } }}>
            <Typography variant="overline" color="primary" component="p">
              Categories
            </Typography>
            <Typography id="categories-title" variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, color: 'sand.contrastText' }}>
              무슨 이야기를
              <br />
              찾으세요?
            </Typography>
          </Box>

          <Stack
            direction="row"
            role="tablist"
            aria-label="카테고리"
            sx={{
              alignSelf: { xs: 'stretch', md: 'auto' },
              maxWidth: { xs: 'none', md: '100%' },
              gap: { xs: 1, md: 0 },
              overflowX: { xs: 'auto', md: 'visible' },
              scrollbarWidth: 'none',
              mx: { xs: -2, md: 0 },
              px: { xs: 2, md: 0 },
              pb: { xs: 0.5, md: 0 },
            }}
          >
            {CATEGORIES.map((item, index) => {
              const active = item.slug === selected
              const Icon = item.icon
              return (
                <ButtonBase
                  key={item.slug}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  role="tab"
                  id={`category-tab-${item.slug}`}
                  aria-selected={active}
                  aria-controls="category-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelected(item.slug)}
                  onKeyDown={(event) => moveFocus(event, index)}
                  sx={{
                    flexShrink: 0,
                    position: 'relative',
                    zIndex: active ? 2 : 1,
                    // 모바일: 알약형 탭
                    flexDirection: { xs: 'row', md: 'column' },
                    gap: { xs: 0.75, md: 0.5 },
                    px: { xs: 2, md: 0 },
                    py: { xs: 1, md: 0 },
                    borderRadius: 999,
                    // 데스크톱: 살짝 겹친 원
                    width: { md: CIRCLE },
                    height: { md: CIRCLE },
                    ml: { md: index === 0 ? 0 : -1.75 },
                    border: 1,
                    borderColor: active ? 'secondary.main' : 'divider',
                    bgcolor: active ? 'secondary.main' : 'background.paper',
                    color: active ? 'secondary.contrastText' : 'text.primary',
                    boxShadow: { md: active ? 6 : 1 },
                    transition: `transform 0.3s ${easeOut}, background-color 0.2s, color 0.2s, box-shadow 0.3s`,
                    '&:hover': { transform: { md: 'translateY(-4px)' }, zIndex: 3 },
                    '&.Mui-focusVisible': { outline: 3, outlineColor: 'primary.main', outlineOffset: 2 },
                    [reducedMotion]: { transition: 'none', '&:hover': { transform: 'none' } },
                  }}
                >
                  <Icon sx={{ fontSize: { xs: 18, md: 30 }, color: active ? 'inherit' : 'primary.main', mb: { md: 0.75 } }} />
                  <Typography
                    component="span"
                    sx={{
                      display: { xs: 'none', md: 'block' },
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      opacity: active ? 0.9 : 1,
                      color: active ? 'inherit' : 'text.secondary',
                    }}
                  >
                    {item.en}
                  </Typography>
                  <Typography component="span" sx={{ fontWeight: 700, fontSize: { xs: '0.875rem', md: '0.9375rem' }, whiteSpace: 'nowrap' }}>
                    {item.label}
                  </Typography>
                </ButtonBase>
              )
            })}
          </Stack>
        </Box>

        <Box
          key={selected}
          id="category-panel"
          role="tabpanel"
          aria-labelledby={`category-tab-${selected}`}
          sx={{
            mt: { xs: 4, md: 6 },
            animation: `${fadeUp} 0.4s ${easeOut}`,
            [reducedMotion]: { animation: 'none' },
          }}
        >
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 2, md: 3 } }}>
            {items.map((post) => (
              <Card
                key={post.id}
                component="article"
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                  p: 3,
                  minHeight: 200,
                  border: 0,
                  borderRadius: '20px',
                  transition: `transform 0.3s ${easeOut}, box-shadow 0.3s`,
                  '&:hover, &:focus-within': { transform: 'translateY(-4px)', boxShadow: 4 },
                  [reducedMotion]: { transition: 'none', '&:hover, &:focus-within': { transform: 'none' } },
                }}
              >
                <Box sx={{ width: 36, height: 36, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'primary.light', color: 'primary.main' }}>
                  <CategoryIcon sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="h3" component="h3" sx={{ ...clamp(2), fontSize: '1.0625rem', lineHeight: 1.45 }}>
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
                <Box sx={{ mt: 'auto' }}>
                  <Typography variant="body2" color="text.secondary">
                    {post.author.nickname}
                    {post.place ? ` · ${post.place}` : ''} · {formatRelative(post.createdAt)}
                  </Typography>
                  <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 0.5, fontWeight: 600 }}>
                    {post.tags.slice(0, 3).map((tag) => `#${tag}`).join(' ') || category.label}
                  </Typography>
                </Box>
              </Card>
            ))}
          </Box>
          <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 5 } }}>
            <Button
              component={RouterLink}
              to={`/posts?category=${category.slug}`}
              variant="outlined"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{ bgcolor: 'background.paper' }}
            >
              {category.label} 전체 보기
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default CategoryShowcase
