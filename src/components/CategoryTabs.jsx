import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import { CATEGORIES } from '../data/categories.js'

// 전체 + 6개 카테고리 탭. value는 slug, 전체는 'all'
function CategoryTabs({ value, onChange }) {
  return (
    <Tabs
      value={value}
      onChange={(_, next) => onChange(next)}
      variant="scrollable"
      allowScrollButtonsMobile
      aria-label="카테고리"
      sx={{ borderBottom: 1, borderColor: 'divider', '& .MuiTab-root': { fontWeight: 600, minWidth: 72 } }}
    >
      <Tab label="전체" value="all" />
      {CATEGORIES.map((category) => (
        <Tab key={category.slug} label={category.label} value={category.slug} />
      ))}
    </Tabs>
  )
}

export default CategoryTabs
