import Button from '@mui/material/Button'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import useCommunity from '../hooks/useCommunity.js'
import { heartPop, reducedMotion } from '../animations.js'
import { formatCount } from '../utils/format.js'

// 글·댓글 좋아요 토글. 누르면 바로 숫자와 아이콘이 바뀐다.
function LikeButton({ type = 'post', id, count, size = 'medium' }) {
  const { isPostLiked, isCommentLiked, togglePostLike, toggleCommentLike } = useCommunity()
  const liked = type === 'post' ? isPostLiked(id) : isCommentLiked(id)
  const toggle = () => (type === 'post' ? togglePostLike(id) : toggleCommentLike(id))
  const Icon = liked ? FavoriteIcon : FavoriteBorderIcon

  return (
    <Button
      onClick={toggle}
      aria-pressed={liked}
      aria-label={`좋아요 ${formatCount(count)}개`}
      size={size}
      color="inherit"
      startIcon={
        <Icon
          key={String(liked)}
          sx={{
            color: liked ? 'secondary.light' : 'text.secondary',
            animation: liked ? `${heartPop} 0.35s ease-out` : 'none',
            [reducedMotion]: { animation: 'none' },
          }}
        />
      }
      sx={{
        minWidth: 0,
        px: size === 'small' ? 1 : 1.5,
        color: liked ? 'secondary.main' : 'text.secondary',
        fontWeight: 600,
      }}
    >
      {formatCount(count)}
    </Button>
  )
}

export default LikeButton
