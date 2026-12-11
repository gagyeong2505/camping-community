import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Snackbar from '@mui/material/Snackbar'
import Typography from '@mui/material/Typography'
import { CommunityContext } from '../hooks/useCommunity.js'
import useAuth from '../hooks/useAuth.js'
import { toComment, toPost, toUser } from '../utils/records.js'
import { removeImages, supabase, uploadImage } from '../utils/supabase.js'

const EMPTY_MINE = { userId: null, likedPosts: new Set(), likedComments: new Set(), bookmarks: [] }
const UNKNOWN_USER = { id: null, nickname: '알 수 없는 캠퍼', bio: '', styles: [] }
const FAILED = '저장하지 못했어요. 잠시 후 다시 시도해 주세요.'

const toggleInSet = (set, id) => {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

// 새로 고른 파일은 올리고, 기존 사진은 { photo | url, fallback }만 남긴다.
async function prepareImages(images, userId) {
  return Promise.all(
    images.map(async (image) => {
      if (image.file) {
        const url = await uploadImage('post-images', userId, image.file)
        const seed = Math.floor(Math.random() * 1000)
        return { url, fallback: { scene: 'forest', time: 'day', subject: 'none', seed } }
      }
      const { photo, url, fallback } = image
      return photo ? { photo, fallback } : { url, fallback }
    }),
  )
}

// 글, 댓글, 프로필은 처음에 한 번 모두 불러온다. 실패하면 null.
async function fetchCommunity() {
  const [posts, comments, profiles] = await Promise.all([
    supabase.from('posts').select('*').order('created_at', { ascending: false }),
    supabase.from('comments').select('*'),
    supabase.from('profiles').select('*'),
  ])
  if (posts.error || comments.error || profiles.error) return null
  return { posts: posts.data.map(toPost), comments: comments.data.map(toComment), profiles: profiles.data.map(toUser) }
}

const postFields = (form, images) => ({
  category: form.category,
  title: form.title.trim(),
  content: form.content.trim(),
  images,
  tags: form.tags,
})

function CommunityProvider({ children }) {
  const { user, isMember, requireMember } = useAuth()
  const [status, setStatus] = useState('loading')
  const [rawPosts, setRawPosts] = useState([])
  const [comments, setComments] = useState([])
  const [profiles, setProfiles] = useState([])
  const [mine, setMine] = useState(EMPTY_MINE)
  const [toast, setToast] = useState(null)
  const pending = useRef(new Set())
  const viewed = useRef(new Set())

  const notify = useCallback((message, action) => setToast({ message, action, key: Date.now() }), [])

  const load = useCallback(
    () =>
      fetchCommunity().then((data) => {
        if (!data) return setStatus('error')
        setRawPosts(data.posts)
        setComments(data.comments)
        setProfiles(data.profiles)
        setStatus('ready')
      }),
    [],
  )

  useEffect(() => {
    if (!supabase) return
    load()
  }, [load])

  // 내 좋아요와 저장 목록은 로그인한 회원 것만 불러온다.
  const userId = user?.id
  useEffect(() => {
    if (!userId) return undefined
    let active = true
    Promise.all([
      supabase.from('post_likes').select('post_id'),
      supabase.from('comment_likes').select('comment_id'),
      supabase.from('bookmarks').select('post_id, created_at').order('created_at', { ascending: false }),
    ]).then(([postLikes, commentLikes, bookmarks]) => {
      if (!active) return
      setMine({
        userId,
        likedPosts: new Set((postLikes.data ?? []).map((row) => row.post_id)),
        likedComments: new Set((commentLikes.data ?? []).map((row) => row.comment_id)),
        bookmarks: (bookmarks.data ?? []).map((row) => ({ postId: row.post_id, savedAt: row.created_at })),
      })
    })
    return () => {
      active = false
    }
  }, [userId])

  const my = isMember && mine.userId === userId ? mine : EMPTY_MINE

  // 내 프로필은 방금 고친 내용이 보이도록 로그인 정보를 쓴다.
  const getUser = useCallback(
    (id) => (id === user?.id ? user : profiles.find((profile) => profile.id === id)) ?? UNKNOWN_USER,
    [profiles, user],
  )

  const posts = useMemo(
    () =>
      rawPosts.map((post) => ({
        ...post,
        author: getUser(post.authorId),
        commentCount: comments.filter((comment) => comment.postId === post.id && !comment.isDeleted).length,
      })),
    [rawPosts, comments, getUser],
  )

  const value = useMemo(() => {
    const getPost = (id) => posts.find((post) => post.id === Number(id))

    const enrichComment = (comment) => ({ ...comment, author: getUser(comment.authorId) })

    // 같은 버튼을 빠르게 여러 번 눌러도 요청은 하나만 보낸다.
    const once = async (key, task) => {
      if (pending.current.has(key)) return
      pending.current.add(key)
      try {
        await task()
      } finally {
        pending.current.delete(key)
      }
    }

    const toggleLike = ({ key, table, column, id, liked, field, setItems }) =>
      once(key, async () => {
        const query = liked
          ? supabase.from(table).delete().eq(column, id).eq('user_id', userId)
          : supabase.from(table).insert({ [column]: id })
        const { error } = await query
        if (error) return notify(FAILED)
        setMine((current) => ({ ...current, [field]: toggleInSet(current[field], id) }))
        setItems((current) => current.map((item) => (item.id === id ? { ...item, likeCount: item.likeCount + (liked ? -1 : 1) } : item)))
      })

    return {
      posts,
      getPost,
      getUser,
      // 지금 내 닉네임과 다른 회원 닉네임을 함께 찾는다.
      getUserByNickname: (nickname) =>
        user?.nickname === nickname ? user : profiles.find((profile) => profile.nickname === nickname && profile.id !== user?.id),
      getPostComments: (postId) => comments.filter((comment) => comment.postId === postId).map(enrichComment),
      getUserComments: (id) =>
        comments
          .filter((comment) => comment.authorId === id && !comment.isDeleted)
          .map((comment) => ({ ...enrichComment(comment), post: getPost(comment.postId) }))
          .filter((comment) => comment.post)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      getUserStats: (id) => {
        const own = posts.filter((post) => post.authorId === id)
        return {
          posts: own.length,
          comments: comments.filter((comment) => comment.authorId === id && !comment.isDeleted).length,
          likes: own.reduce((sum, post) => sum + post.likeCount, 0),
        }
      },

      // 글을 열 때 조회수를 올린다. 같은 글은 한 번 방문에 한 번만 센다.
      viewPost: (id) => {
        if (viewed.current.has(id)) return
        viewed.current.add(id)
        supabase.rpc('increment_post_view', { target_id: id }).then(({ error }) => {
          if (!error) setRawPosts((current) => current.map((post) => (post.id === id ? { ...post, viewCount: post.viewCount + 1 } : post)))
        })
      },

      // 성공하면 글 id, 실패하면 null을 돌려준다.
      createPost: async (form) => {
        try {
          const images = await prepareImages(form.images, userId)
          const { data, error } = await supabase.from('posts').insert(postFields(form, images)).select().single()
          if (error) throw error
          setRawPosts((current) => [toPost(data), ...current])
          return data.id
        } catch {
          notify(FAILED)
          return null
        }
      },
      updatePost: async (id, form) => {
        try {
          const before = getPost(id)
          const images = await prepareImages(form.images, userId)
          const { data, error } = await supabase
            .from('posts')
            .update({ ...postFields(form, images), updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single()
          if (error) throw error
          const kept = new Set(images.map((image) => image.url))
          removeImages('post-images', before.images.map((image) => image.url).filter((url) => url && !kept.has(url)))
          setRawPosts((current) => current.map((post) => (post.id === id ? toPost(data) : post)))
          return data.id
        } catch {
          notify(FAILED)
          return null
        }
      },
      deletePost: async (id) => {
        const before = getPost(id)
        const { error } = await supabase.from('posts').delete().eq('id', id)
        if (error) {
          notify('삭제하지 못했어요. 잠시 후 다시 시도해 주세요.')
          return false
        }
        removeImages('post-images', before.images.map((image) => image.url))
        setRawPosts((current) => current.filter((post) => post.id !== id))
        setComments((current) => current.filter((comment) => comment.postId !== id))
        return true
      },

      isPostLiked: (id) => my.likedPosts.has(id),
      togglePostLike: (id) => {
        if (!requireMember('좋아요를 누르려면 로그인해 주세요.')) return
        const liked = my.likedPosts.has(id)
        toggleLike({ key: `post-${id}`, table: 'post_likes', column: 'post_id', id, liked, field: 'likedPosts', setItems: setRawPosts })
      },
      isCommentLiked: (id) => my.likedComments.has(id),
      toggleCommentLike: (id) => {
        if (!requireMember('댓글에 좋아요를 누르려면 로그인해 주세요.')) return
        const liked = my.likedComments.has(id)
        toggleLike({ key: `comment-${id}`, table: 'comment_likes', column: 'comment_id', id, liked, field: 'likedComments', setItems: setComments })
      },

      // 저장 목록은 본인만 본다.
      bookmarkedPosts: my.bookmarks.map((bookmark) => ({ ...getPost(bookmark.postId), savedAt: bookmark.savedAt })).filter((post) => post.id),
      isBookmarked: (id) => my.bookmarks.some((bookmark) => bookmark.postId === id),
      toggleBookmark: (id) => {
        if (!requireMember('글을 저장하려면 로그인해 주세요.')) return
        const saved = my.bookmarks.some((bookmark) => bookmark.postId === id)
        once(`bookmark-${id}`, async () => {
          const { data, error } = saved
            ? await supabase.from('bookmarks').delete().eq('post_id', id).eq('user_id', userId)
            : await supabase.from('bookmarks').insert({ post_id: id }).select().single()
          if (error) return notify(FAILED)
          setMine((current) => ({
            ...current,
            bookmarks: saved
              ? current.bookmarks.filter((bookmark) => bookmark.postId !== id)
              : [{ postId: id, savedAt: data.created_at }, ...current.bookmarks],
          }))
          if (saved) notify('저장을 취소했어요')
          else notify('저장했어요', { label: '저장 목록 보기', to: '/me?tab=saved' })
        })
      },

      addComment: async ({ postId, parentId = null, content }) => {
        const { data, error } = await supabase.from('comments').insert({ post_id: postId, parent_id: parentId, content }).select().single()
        if (error) return notify(FAILED)
        setComments((current) => [...current, toComment(data)])
      },
      editComment: async (id, content) => {
        const { data, error } = await supabase
          .from('comments')
          .update({ content, updated_at: new Date().toISOString() })
          .eq('id', id)
          .select()
          .single()
        if (error) return notify(FAILED)
        setComments((current) => current.map((comment) => (comment.id === id ? toComment(data) : comment)))
      },
      // 답글이 있으면 "삭제된 댓글입니다"로 남기고, 없으면 지운다.
      deleteComment: async (id) => {
        const hasReplies = comments.some((comment) => comment.parentId === id)
        if (hasReplies) {
          const { data, error } = await supabase.from('comments').update({ content: '', is_deleted: true }).eq('id', id).select().single()
          if (error) return notify(FAILED)
          setComments((current) => current.map((comment) => (comment.id === id ? toComment(data) : comment)))
        } else {
          const { error } = await supabase.from('comments').delete().eq('id', id)
          if (error) return notify(FAILED)
          setComments((current) => current.filter((comment) => comment.id !== id))
        }
      },

      notify,
    }
  }, [posts, comments, profiles, my, user, userId, getUser, requireMember, notify])

  if (status !== 'ready') {
    return (
      <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 3, textAlign: 'center' }}>
        {status === 'loading' && supabase ? (
          <CircularProgress aria-label="불러오는 중" />
        ) : (
          <Box>
            <Typography>{supabase ? '이야기를 불러오지 못했어요.' : '커뮤니티 설정이 아직 없어요.'}</Typography>
            {supabase && (
              <Button
                variant="contained"
                onClick={() => {
                  setStatus('loading')
                  load()
                }}
                sx={{ mt: 2 }}
              >
                다시 불러오기
              </Button>
            )}
          </Box>
        )}
      </Box>
    )
  }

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
