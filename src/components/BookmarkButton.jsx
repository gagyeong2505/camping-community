import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import useCommunity from '../hooks/useCommunity.js'

// 저장(북마크) 토글. overlay는 카드 사진 위에 올리는 모양
function BookmarkButton({ postId, overlay = false, size = 'medium' }) {
  const { isBookmarked, toggleBookmark } = useCommunity()
  const saved = isBookmarked(postId)
  const Icon = saved ? BookmarkIcon : BookmarkBorderIcon

  return (
    <Tooltip title={saved ? '저장 취소' : '저장'}>
      <IconButton
        onClick={() => toggleBookmark(postId)}
        aria-pressed={saved}
        aria-label="저장"
        size={size}
        sx={[
          { position: 'relative', zIndex: 1, color: saved ? 'primary.main' : 'text.secondary' },
          overlay && {
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { bgcolor: 'background.paper' },
          },
        ]}
      >
        <Icon fontSize={size === 'small' ? 'small' : 'medium'} />
      </IconButton>
    </Tooltip>
  )
}

export default BookmarkButton
