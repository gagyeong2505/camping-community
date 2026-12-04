import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import AuthorChip from './AuthorChip.jsx'
import CommentForm from './CommentForm.jsx'
import LikeButton from './LikeButton.jsx'
import UserAvatar from './UserAvatar.jsx'
import useMockAuth from '../hooks/useMockAuth.js'
import { formatRelative } from '../utils/format.js'

// 맨 앞의 @닉네임은 강조해서 보여 준다.
function CommentText({ content }) {
  const match = content.match(/^(@\S+)\s([\s\S]*)$/)
  return (
    <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', mt: 0.5 }}>
      {match ? (
        <>
          <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>
            {match[1]}
          </Box>{' '}
          {match[2]}
        </>
      ) : (
        content
      )}
    </Typography>
  )
}

// 댓글 한 개: 아바타, 닉네임(+작성자 배지), 시간(+수정됨), 내용, 좋아요, 답글, 본인 메뉴
function CommentItem({ comment, postAuthorId, onReply, onEdit, onDelete, isReply = false }) {
  const { user } = useMockAuth()
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [editing, setEditing] = useState(false)
  const mine = user?.id === comment.authorId

  if (comment.isDeleted) {
    return (
      <Stack direction="row" sx={{ gap: 1.5, py: 1.5 }}>
        <Box sx={{ width: isReply ? 28 : 36, height: isReply ? 28 : 36, borderRadius: '50%', bgcolor: 'sand.main', flexShrink: 0 }} />
        <Typography variant="body2" color="text.secondary" sx={{ py: 0.75 }}>
          삭제된 댓글입니다.
        </Typography>
      </Stack>
    )
  }

  return (
    <Stack direction="row" sx={{ gap: 1.5, py: 1.5 }} component="article" aria-label={`${comment.author.nickname}님의 댓글`}>
      <UserAvatar user={comment.author} size={isReply ? 28 : 36} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <AuthorChip user={comment.author} showAvatar={false} />
          {comment.authorId === postAuthorId && (
            <Chip label="작성자" size="small" sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: 'primary.light', color: 'primary.main' }} />
          )}
          <Typography variant="caption" color="text.secondary">
            {formatRelative(comment.createdAt)}
            {comment.updatedAt && ' (수정됨)'}
          </Typography>
          {mine && !editing && (
            <>
              <IconButton
                size="small"
                onClick={(event) => setMenuAnchor(event.currentTarget)}
                aria-label="댓글 메뉴"
                aria-haspopup="menu"
                sx={{ ml: 'auto' }}
              >
                <MoreHorizIcon fontSize="small" />
              </IconButton>
              <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null)
                    setEditing(true)
                  }}
                >
                  수정
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null)
                    onDelete(comment)
                  }}
                  sx={{ color: 'error.main' }}
                >
                  삭제
                </MenuItem>
              </Menu>
            </>
          )}
        </Stack>

        {editing ? (
          <Box sx={{ mt: 1 }}>
            <CommentForm
              compact
              autoFocus
              initialValue={comment.content}
              submitLabel="수정"
              placeholder="댓글 수정"
              onSubmit={(content) => {
                onEdit(comment.id, content)
                setEditing(false)
              }}
              onCancel={() => setEditing(false)}
            />
          </Box>
        ) : (
          <CommentText content={comment.content} />
        )}

        {!editing && (
          <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5, mt: 0.5, ml: -1 }}>
            <LikeButton type="comment" id={comment.id} count={comment.likeCount} size="small" />
            <Button size="small" color="inherit" onClick={() => onReply(comment)} sx={{ color: 'text.secondary', minWidth: 0 }}>
              답글
            </Button>
          </Stack>
        )}
      </Box>
    </Stack>
  )
}

export default CommentItem
