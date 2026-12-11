import { useCallback, useMemo, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Snackbar from '@mui/material/Snackbar'
import { CommunityContext } from '../hooks/useCommunity.js'
import useAuth from '../hooks/useAuth.js'
import { COMMENTS, INITIAL_LIKED_COMMENT_IDS } from '../data/comments.js'
import { INITIAL_BOOKMARKS, INITIAL_LIKED_POST_IDS, POSTS } from '../data/posts.js'
import { getUser } from '../data/users.js'

const initialLikedPosts = new Set(INITIAL_LIKED_POST_IDS)
const initialLikedComments = new Set(INITIAL_LIKED_COMMENT_IDS)

// 좋아요 수 = 목업 수 - 처음 누른 상태 + 지금 누른 상태
const adjustCount = (base, initiallyOn, on) => base - (initiallyOn ? 1 : 0) + (on ? 1 : 0)

const toggleInSet = (set, id) => {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

function CommunityProvider({ children }) {
  const { user, isMember, requireMember } = useAuth()
  const [comments, setComments] = useState(COMMENTS)
  const [likedPosts, setLikedPosts] = useState(initialLikedPosts)
  const [likedComments, setLikedComments] = useState(initialLikedComments)
  const [bookmarks, setBookmarks] = useState(INITIAL_BOOKMARKS)
  const [toast, setToast] = useState(null)

  const notify = useCallback((message, action) => setToast({ message, action, key: Date.now() }), [])

  const posts = useMemo(
    () =>
      POSTS.map((post) => ({
        ...post,
        author: getUser(post.authorId),
        likeCount: adjustCount(post.likeCount, initialLikedPosts.has(post.id), likedPosts.has(post.id)),
        commentCount: comments.filter((comment) => comment.postId === post.id && !comment.isDeleted).length,
      })).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [comments, likedPosts],
  )

  const value = useMemo(() => {
    const getPost = (id) => posts.find((post) => post.id === Number(id))

    // 가입한 회원은 목업 회원 목록에 없으므로 로그인한 회원 정보로 채운다.
    const enrichComment = (comment) => ({
      ...comment,
      author: getUser(comment.authorId) ?? (comment.authorId === user?.id ? user : undefined),
      likeCount: adjustCount(comment.likeCount, initialLikedComments.has(comment.id), likedComments.has(comment.id)),
    })

    return {
      posts,
      getPost,
      getPostComments: (postId) => comments.filter((comment) => comment.postId === postId).map(enrichComment),
      getUserComments: (userId) =>
        comments
          .filter((comment) => comment.authorId === userId && !comment.isDeleted)
          .map((comment) => ({ ...enrichComment(comment), post: getPost(comment.postId) }))
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      getUserStats: (userId) => {
        const own = posts.filter((post) => post.authorId === userId)
        return {
          posts: own.length,
          comments: comments.filter((comment) => comment.authorId === userId && !comment.isDeleted).length,
          likes: own.reduce((sum, post) => sum + post.likeCount, 0),
        }
      },

      isPostLiked: (id) => isMember && likedPosts.has(id),
      togglePostLike: (id) => {
        if (!requireMember('좋아요를 누르려면 로그인해 주세요.')) return
        setLikedPosts((current) => toggleInSet(current, id))
      },
      isCommentLiked: (id) => isMember && likedComments.has(id),
      toggleCommentLike: (id) => {
        if (!requireMember('댓글에 좋아요를 누르려면 로그인해 주세요.')) return
        setLikedComments((current) => toggleInSet(current, id))
      },

      // 저장 목록은 본인만 본다.
      bookmarkedPosts: isMember
        ? bookmarks.map((bookmark) => ({ ...getPost(bookmark.postId), savedAt: bookmark.savedAt })).filter((post) => post.id)
        : [],
      isBookmarked: (id) => isMember && bookmarks.some((bookmark) => bookmark.postId === id),
      toggleBookmark: (id) => {
        if (!requireMember('글을 저장하려면 로그인해 주세요.')) return
        if (bookmarks.some((bookmark) => bookmark.postId === id)) {
          setBookmarks((current) => current.filter((bookmark) => bookmark.postId !== id))
          notify('저장을 취소했어요')
        } else {
          setBookmarks((current) => [{ postId: id, savedAt: new Date().toISOString() }, ...current])
          notify('저장했어요', { label: '저장 목록 보기', to: '/me?tab=saved' })
        }
      },

      addComment: ({ postId, parentId = null, content }) =>
        setComments((current) => [
          ...current,
          {
            id: `c${Date.now()}`,
            postId,
            parentId,
            authorId: user.id,
            content,
            likeCount: 0,
            createdAt: new Date().toISOString(),
          },
        ]),
      editComment: (id, content) =>
        setComments((current) =>
          current.map((comment) =>
            comment.id === id ? { ...comment, content, updatedAt: new Date().toISOString() } : comment,
          ),
        ),
      // 답글이 있으면 "삭제된 댓글입니다"로 남기고, 없으면 지운다.
      deleteComment: (id) =>
        setComments((current) => {
          const hasReplies = current.some((comment) => comment.parentId === id)
          if (hasReplies) {
            return current.map((comment) => (comment.id === id ? { ...comment, content: '', isDeleted: true } : comment))
          }
          return current.filter((comment) => comment.id !== id)
        }),

      notify,
    }
  }, [posts, comments, likedComments, likedPosts, bookmarks, user, isMember, requireMember, notify])

  return (
    <CommunityContext.Provider value={value}>
      {children}
      <Snackbar
        key={toast?.key}
        open={Boolean(toast)}
        autoHideDuration={3000}
        onClose={(_, reason) => reason !== 'clickaway' && setToast(null)}
        message={toast?.message}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        action={
          toast?.action && (
            <Button
              component={RouterLink}
              to={toast.action.to}
              color="inherit"
              size="small"
              onClick={() => setToast(null)}
              sx={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              {toast.action.label}
            </Button>
          )
        }
      />
    </CommunityContext.Provider>
  )
}

export default CommunityProvider
