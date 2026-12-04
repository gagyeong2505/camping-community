import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SearchIcon from '@mui/icons-material/Search'
import TagChips from './TagChips.jsx'
import { POPULAR_TAGS } from '../data/categories.js'

// 헤더 검색: 키워드를 입력하거나 인기 태그를 고른다.
function SearchDialog({ open, onClose }) {
  const [keyword, setKeyword] = useState('')
  const navigate = useNavigate()

  const go = (to) => {
    onClose()
    setKeyword('')
    navigate(to)
  }

  const submit = (event) => {
    event.preventDefault()
    const query = keyword.trim()
    if (query) go(`/posts?q=${encodeURIComponent(query)}`)
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" sx={{ '& .MuiDialog-container': { alignItems: 'flex-start' } }}>
      <DialogContent sx={{ p: 3 }}>
        <form onSubmit={submit} role="search">
          <TextField
            autoFocus
            fullWidth
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="캠핑장, 장비, 메뉴를 검색해 보세요"
            slotProps={{
              htmlInput: { 'aria-label': '검색어' },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
                sx: { borderRadius: 999 },
              },
            }}
          />
        </form>
        <Typography variant="overline" color="text.secondary" component="p" sx={{ mt: 3, mb: 1 }}>
          인기 태그
        </Typography>
        <TagChips tags={POPULAR_TAGS} size="medium" onSelect={(tag) => go(`/posts?tag=${encodeURIComponent(tag)}`)} />
      </DialogContent>
    </Dialog>
  )
}

export default SearchDialog
