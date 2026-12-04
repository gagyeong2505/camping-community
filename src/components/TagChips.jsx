import { Link as RouterLink } from 'react-router-dom'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'

// 태그 칩 묶음. onSelect가 있으면 선택 칩(selected는 태그 하나 또는 배열), 없으면 해당 태그 목록으로 가는 링크
function TagChips({ tags, size = 'small', selected, onSelect, sx }) {
  return (
    <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, position: 'relative', zIndex: 1, ...sx }}>
      {tags.map((tag) => {
        const active = Array.isArray(selected) ? selected.includes(tag) : selected === tag
        const behavior = onSelect
          ? { onClick: () => onSelect(tag), 'aria-pressed': active }
          : { component: RouterLink, to: `/posts?tag=${encodeURIComponent(tag)}` }
        return (
          <Chip
            key={tag}
            label={`#${tag}`}
            size={size}
            clickable
            {...behavior}
            sx={{
              bgcolor: active ? 'primary.main' : 'sand.main',
              color: active ? 'primary.contrastText' : 'sand.contrastText',
              '&:hover': { bgcolor: active ? 'primary.dark' : 'divider' },
            }}
          />
        )
      })}
    </Stack>
  )
}

export default TagChips
