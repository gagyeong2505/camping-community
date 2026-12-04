import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import EditIcon from '@mui/icons-material/Edit'
import PostCard from '../components/PostCard.jsx'
import PostListItem from '../components/PostListItem.jsx'
import Reveal from '../components/Reveal.jsx'
import Photo from '../components/Photo.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import TagChips from '../components/TagChips.jsx'
import useCommunity from '../hooks/useCommunity.js'
import { CAMPING_STYLES, CATEGORIES, POPULAR_TAGS } from '../data/categories.js'
import { authorUrl, PHOTOS } from '../data/photos.js'

const sectionSpacing = { mt: { xs: 8, md: 12 } }

const heroImage = { photo: PHOTOS.heroCamp, fallback: { scene: 'forest', time: 'night', subject: 'tent', seed: 7 } }

function HomePage() {
  const { posts } = useCommunity()
  const reviews = posts.filter((post) => post.category === 'review').slice(0, 3)
  const questions = posts.filter((post) => post.category === 'qna').slice(0, 4)
  const counts = Object.fromEntries(CATEGORIES.map((category) => [category.slug, posts.filter((post) => post.category === category.slug).length]))

  return (
    <>
      {/* 히어로 */}
      <Box component="section" aria-labelledby="hero-title" sx={{ position: 'relative', overflow: 'hidden', minHeight: { xs: 460, md: 560 }, display: 'flex' }}>
        <Box sx={{ position: 'absolute', inset: 0 }}>
          <Photo image={heroImage} priority position="center 60%" />
        </Box>
        <Box sx={{ position: 'absolute', inset: 0, background: (theme) => theme.palette.hero.overlay }} />
        <Container maxWidth="lg" sx={{ position: 'relative', display: 'flex', alignItems: 'flex-end', pb: { xs: 6, md: 10 } }}>
          <Reveal>
            <Typography variant="overline" component="p" sx={{ color: 'hero.text', opacity: 0.85 }}>
              캠퍼들의 커뮤니티
            </Typography>
            <Typography id="hero-title" variant="display" component="h1" sx={{ color: 'hero.text', mt: 1, maxWidth: 560 }}>
              오늘 밤, 모닥불 앞에서
              <br />
              나누고 싶은 이야기
            </Typography>
            <Typography sx={{ color: 'hero.text', opacity: 0.9, mt: 2, maxWidth: 480 }}>
              다녀온 캠핑장, 아끼는 장비, 불 앞에서 만든 요리까지. 캠퍼들의 이야기를 들어 보세요.
            </Typography>
            <Stack direction="row" sx={{ gap: 1.5, mt: 4, flexWrap: 'wrap' }}>
              <Button component={RouterLink} to="/write" variant="contained" color="secondary" size="large" startIcon={<EditIcon />}>
                글쓰기
              </Button>
              <Button
                component={RouterLink}
                to="/posts"
                variant="outlined"
                size="large"
                sx={{ color: 'hero.text', borderColor: 'hero.text', '&:hover': { borderColor: 'hero.text', bgcolor: 'hero.hover' } }}
              >
                둘러보기
              </Button>
            </Stack>
          </Reveal>
        </Container>
        <Typography
          variant="caption"
          sx={{ position: 'absolute', right: { xs: 12, md: 20 }, bottom: 10, color: 'hero.text', opacity: 0.75 }}
        >
          Photo by{' '}
          <Link href={authorUrl(heroImage.photo)} target="_blank" rel="noopener noreferrer" color="inherit" underline="always">
            {heroImage.photo.author}
          </Link>
          {' / Unsplash'}
        </Typography>
      </Box>

      <Container maxWidth="lg">
        {/* 캠핑 스타일 3갈래 */}
        <Box component="section" aria-labelledby="styles-title" sx={{ mt: { xs: 6, md: 8 } }}>
          <SectionHeader id="styles-title" eyebrow="Camping style" title="어떤 캠핑을 좋아하세요?" />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: { xs: 2, md: 3 } }}>
            {CAMPING_STYLES.map((style, index) => (
              <Reveal key={style.tag} delay={index * 0.1}>
                <Card
                  component={RouterLink}
                  to={`/posts?tag=${encodeURIComponent(style.tag)}`}
                  sx={{
                    position: 'relative',
                    display: 'block',
                    aspectRatio: { xs: '16 / 9', sm: '3 / 4', md: '4 / 5' },
                    borderRadius: '20px',
                    overflow: 'hidden',
                    textDecoration: 'none',
                    border: 0,
                    '&:hover .style-photo': { transform: 'scale(1.05)' },
                    '&:focus-visible': { outline: 3, outlineColor: 'primary.main', outlineOffset: 3 },
                  }}
                >
                  <Box className="style-photo" sx={{ position: 'absolute', inset: 0, transition: 'transform 0.6s' }}>
                    <Photo image={style.image} alt="" sizes="(min-width: 600px) 33vw, 100vw" />
                  </Box>
                  <Box sx={{ position: 'absolute', inset: 0, background: (theme) => theme.palette.hero.cardOverlay }} />
                  <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: 3, color: 'hero.text' }}>
                    <Typography variant="display" component="h3" sx={{ fontSize: '1.75rem' }}>
                      {style.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.5, opacity: 0.9 }}>
                      {style.desc}
                      <ArrowForwardIcon sx={{ fontSize: 16 }} />
                    </Typography>
                  </Box>
                </Card>
              </Reveal>
            ))}
          </Box>
        </Box>

        {/* 카테고리 바로가기 */}
        <Box component="section" aria-labelledby="categories-title" sx={sectionSpacing}>
          <SectionHeader id="categories-title" eyebrow="Categories" title="무슨 이야기를 찾으세요?" to="/posts" />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' }, gap: 2 }}>
            {CATEGORIES.map((category, index) => {
              const Icon = category.icon
              return (
                <Reveal key={category.slug} delay={index * 0.05}>
                  <Card
                    component={RouterLink}
                    to={`/posts?category=${category.slug}`}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1.5,
                      p: 2.5,
                      height: '100%',
                      textDecoration: 'none',
                      color: 'text.primary',
                      transition: 'border-color 0.2s, background-color 0.2s',
                      '&:hover': { borderColor: 'primary.main', bgcolor: 'primary.light' },
                    }}
                  >
                    <Box sx={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'sand.main', color: 'primary.main' }}>
                      <Icon />
                    </Box>
                    <div>
                      <Typography sx={{ fontWeight: 700 }}>{category.label}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {category.desc} · {counts[category.slug]}
                      </Typography>
                    </div>
                  </Card>
                </Reveal>
              )
            })}
          </Box>
        </Box>

        {/* 인기 태그 */}
        <Box component="section" aria-labelledby="tags-title" sx={{ mt: { xs: 6, md: 8 } }}>
          <Typography id="tags-title" variant="overline" color="text.secondary" component="h2" sx={{ mb: 1.5 }}>
            지금 많이 보는 태그
          </Typography>
          <TagChips tags={POPULAR_TAGS} size="medium" />
        </Box>

        {/* 최신 후기 */}
        <Box component="section" aria-labelledby="reviews-title" sx={sectionSpacing}>
          <SectionHeader id="reviews-title" eyebrow="Latest reviews" title="최신 캠핑장 후기" to="/posts?category=review" />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            {reviews.map((post, index) => (
              <Reveal key={post.id} delay={index * 0.1}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </Box>
        </Box>

        {/* 최신 질문 */}
        <Box component="section" aria-labelledby="questions-title" sx={sectionSpacing}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' }, gap: { xs: 3, md: 6 } }}>
            <Box>
              <Typography variant="overline" color="primary" component="p">
                Q&A
              </Typography>
              <Typography id="questions-title" variant="h2">
                초보 캠퍼의 질문에
                <br />
                답해 주세요
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2 }}>
                처음엔 누구나 초보였어요. 아는 만큼 나눠 주세요.
              </Typography>
              <Link component={RouterLink} to="/posts?category=qna" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 2, fontWeight: 600 }}>
                질문 전체 보기 <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Link>
            </Box>
            <Box sx={{ borderTop: 1, borderColor: 'divider' }}>
              {questions.map((post) => (
                <PostListItem key={post.id} post={post} dense />
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </>
  )
}

export default HomePage
