// Supabase 행을 화면에서 쓰는 모양(camelCase)으로 바꾼다.

export const toUser = (row) => ({
  id: row.id,
  nickname: row.nickname,
  bio: row.bio ?? '',
  styles: row.styles ?? [],
  avatarUrl: row.avatar_url ?? undefined,
  joinedAt: row.created_at,
})

export const toPost = (row) => ({
  id: row.id,
  authorId: row.author_id,
  category: row.category,
  title: row.title,
  content: row.content,
  place: row.place ?? undefined,
  images: row.images ?? [],
  tags: row.tags ?? [],
  viewCount: row.view_count,
  likeCount: row.like_count,
  createdAt: row.created_at,
  updatedAt: row.updated_at ?? undefined,
})

export const toComment = (row) => ({
  id: row.id,
  postId: row.post_id,
  parentId: row.parent_id,
  authorId: row.author_id,
  content: row.content,
  isDeleted: row.is_deleted,
  likeCount: row.like_count,
  createdAt: row.created_at,
  updatedAt: row.updated_at ?? undefined,
})
