import ForestIcon from '@mui/icons-material/Forest'
import BackpackIcon from '@mui/icons-material/Backpack'
import OutdoorGrillIcon from '@mui/icons-material/OutdoorGrill'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'
import TipsAndUpdatesOutlinedIcon from '@mui/icons-material/TipsAndUpdatesOutlined'
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined'
import { PHOTOS } from './photos.js'

// en: 홈 카테고리 원형 탭의 영문 라벨
// layout: 사진이 중요한 카테고리는 카드 그리드(grid), 글이 중심인 카테고리는 리스트(list)
export const CATEGORIES = [
  { slug: 'review', en: 'Review', label: '캠핑장 후기', short: '후기', desc: '다녀온 캠핑장 이야기', icon: ForestIcon, layout: 'grid' },
  { slug: 'gear', en: 'Gear', label: '장비 이야기', short: '장비', desc: '텐트부터 화기까지', icon: BackpackIcon, layout: 'grid' },
  { slug: 'recipe', en: 'Recipe', label: '캠핑 요리', short: '요리', desc: '오늘의 캠핑 메뉴', icon: OutdoorGrillIcon, layout: 'grid' },
  { slug: 'qna', en: 'Q&A', label: '질문 있어요', short: '질문', desc: '초보도 편하게 물어봐요', icon: HelpOutlineOutlinedIcon, layout: 'list' },
  { slug: 'tip', en: 'Tips', label: '꿀팁', short: '꿀팁', desc: '정리법과 안전 수칙', icon: TipsAndUpdatesOutlinedIcon, layout: 'list' },
  { slug: 'free', en: 'Free talk', label: '자유', short: '자유', desc: '잡담과 캠핑 인증샷', icon: ForumOutlinedIcon, layout: 'list' },
]

export const getCategory = (slug) => CATEGORIES.find((category) => category.slug === slug)

export const TAG_GROUPS = [
  { label: '스타일', tags: ['오토캠핑', '백패킹', '차박', '글램핑', '미니멀'] },
  { label: '입지', tags: ['숲', '계곡', '바다', '산', '호수'] },
  { label: '조건', tags: ['반려견동반', '아이와함께', '솔캠', '겨울캠핑'] },
]

export const ALL_TAGS = TAG_GROUPS.flatMap((group) => group.tags)

export const POPULAR_TAGS = ['겨울캠핑', '솔캠', '차박', '숲', '백패킹', '계곡', '아이와함께', '반려견동반', '바다']

// 홈의 캠핑 스타일 3갈래 카드
export const CAMPING_STYLES = [
  {
    tag: '오토캠핑',
    title: '오토캠핑',
    desc: '차에 짐을 싣고 넉넉하게',
    image: { photo: PHOTOS.lakeTent, fallback: { scene: 'lake', time: 'day', subject: 'tent', seed: 11 } },
  },
  {
    tag: '백패킹',
    title: '백패킹',
    desc: '가방 하나로 능선 위까지',
    image: { photo: PHOTOS.sunriseHiker, fallback: { scene: 'mountain', time: 'dawn', subject: 'pack', seed: 23 } },
  },
  {
    tag: '차박',
    title: '차박',
    desc: '트렁크를 열면 바로 바다',
    image: { photo: PHOTOS.coastCar, fallback: { scene: 'sea', time: 'dusk', subject: 'van', seed: 37 } },
  },
]
