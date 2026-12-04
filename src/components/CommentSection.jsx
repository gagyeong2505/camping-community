import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import CommentForm from './CommentForm.jsx'
import CommentItem from './CommentItem.jsx'
import ConfirmDialog from './ConfirmDialog.jsx'
import useCommunity from '../hooks/useCommunity.js'
import useMockAuth from '../hooks/useMockAuth.js'

const PAGE_SIZE = 20
const REPLY_PREVIEW = 3

const byOldest = (a, b) => a.createdAt.localeCompare(b.createdAt)

// 댓글 수와 정렬 → 입력창 → 댓글 목록. 답글은 1단계까지만 들여쓴다.
function CommentSection({ postId, postAuthorId }) {
  const { getPostComments, addComment, editComment, deleteComment, notify } = useCommunity()
  const { isMember, requireMember } = useMockAuth()
  const location = useLocation()
  const [order, setOrder] = useState('oldest')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [expanded, setExpanded] = useState(() => new Set())
  const [replyTarget, setReplyTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const comments = getPostComments(postId)
  const total = comments.filter((comment) => !comment.isDeleted).length
  const threads = comments
    .filter((comment) => !comment.parentId)
    .sort((a, b) => (order === 'oldest' ? byOldest(a, b) : byOldest(b, a)))
  const repliesOf = (id) => comments.filter((comment) => comment.parentId === id).sort(byOldest)

  // 답글에 답글을 달면 같은 묶음 맨 아래에 @닉네임을 붙여 단다.
  const startReply = (comment) => {
    if (!requireMember('답글을 달려면 로그인해 주세요.')) return
    const threadId = comment.parentId ?? comment.id
    setReplyTarget({ threadId, mention: comment.parentId ? `@${comment.author.nickname} ` : '', key: Date.now() })
    setExpanded((current) => new Set(current).add(threadId))
  }

  const confirmDelete = () => {
    deleteComment(deleteTarget.id)
    setDeleteTarget(null)
    notify('댓글을 삭제했어요')
  }

  return (
    <Box component="section" id="comments" aria-labelledby="comments-title" sx={{ scrollMarginTop: 96 }}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography id="comments-title" variant="h3" component="h2">
          댓글 <Box component="span" sx={{ color: 'primary.main' }}>{total}</Box>
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={order}
          onChange={(_, next) => next && setOrder(next)}
          aria-label="댓글 정렬"
          sx={{ '& .MuiToggleButton-root': { px: 1.5, py: 0.25, fontWeight: 600, border: 0, borderRadius: '999px !important' } }}
        >
          <ToggleButton value="oldest">등록순</ToggleButton>
          <ToggleButton value="newest">최신순</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      {isMember ? (
        <CommentForm onSubmit={(content) => addComment({ postId, content })} />
      ) : (
        <Button
          component={RouterLink}
          to="/login"
          state={{ from: location }}
          variant="outlined"
          fullWidth
          sx={{ py: 1.5, borderStyle: 'dashed', borderRadius: 3 }}
        >
          로그인하고 댓글 남기기
        </Button>
      )}

      <Box sx={{ mt: 2 }}>
        {threads.length === 0 && (
          <Typography color="text.secondary" sx={{ py: 6, textAlign: 'center' }}>
            첫 댓글을 남겨 주세요.
          </Typography>
        )}
        {threads.slice(0, visibleCount).map((thread) => {
          const replies = repliesOf(thread.id)
          const open = expanded.has(thread.id)
          const shown = open ? replies : replies.slice(0, REPLY_PREVIEW)
          const replying = replyTarget?.threadId === thread.id

          return (
            <Box key={thread.id} sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <CommentItem
                comment={thread}
                postAuthorId={postAuthorId}
                onReply={startReply}
                onEdit={editComment}
                onDelete={setDeleteTarget}
              />
              {(replies.length > 0 || replying) && (
                <Box sx={{ ml: { xs: 2, sm: 6 }, pl: 2, borderLeft: 2, borderColor: 'sand.main', mb: 1.5 }}>
                  {shown.map((reply) => (
                    <CommentItem
                      key={reply.id}
                      comment={reply}
                      postAuthorId={postAuthorId}
                      onReply={startReply}
                      onEdit={editComment}
                      onDelete={setDeleteTarget}
                      isReply
                    />
                  ))}
                  {!open && replies.length > REPLY_PREVIEW && (
                    <Button
                      size="small"
                      onClick={() => setExpanded((current) => new Set(current).add(thread.id))}
                      sx={{ fontWeight: 600 }}
                    >
                      답글 {replies.length - REPLY_PREVIEW}개 더 보기
                    </Button>
                  )}
                  {replying && (
                    <Box sx={{ py: 1.5 }}>
                      <CommentForm
                        key={replyTarget.key}
                        compact
                        autoFocus
                        initialValue={replyTarget.mention}
                        placeholder="답글을 남겨 주세요"
                        submitLabel="답글 등록"
                        onSubmit={(content) => {
                          addComment({ postId, parentId: thread.id, content })
                          setReplyTarget(null)
                        }}
                        onCancel={() => setReplyTarget(null)}
                      />
                    </Box>
                  )}
                </Box>
              )}
            </Box>
          )
        })}
      </Box>

      {threads.length > visibleCount && (
        <Button onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} fullWidth sx={{ mt: 2 }}>
          댓글 더 보기
        </Button>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="댓글을 삭제할까요?"
        message={
          deleteTarget && repliesOf(deleteTarget.id).length > 0
            ? '답글이 있어서 "삭제된 댓글입니다"로 남아요.'
            : '삭제한 댓글은 되돌릴 수 없어요.'
        }
        confirmLabel="삭제"
        danger
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </Box>
  )
}

export default CommentSection
