import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 환경 변수가 없으면 null로 두고, 로그인 화면에서 설정 안내를 보여 준다.
export const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null

// 사진을 <user id>/ 폴더에 올리고 공개 URL을 돌려준다. 실패하면 오류를 던진다.
export async function uploadImage(bucket, userId, file) {
  const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
  const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type })
  if (error) throw error
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl
}

// 공개 URL에서 버킷 안 경로를 꺼내 지운다. 다른 곳의 URL이면 건너뛴다. 실패해도 화면 동작은 막지 않는다.
export async function removeImages(bucket, urls) {
  const marker = `/storage/v1/object/public/${bucket}/`
  const paths = urls.filter((url) => url?.includes(marker)).map((url) => decodeURIComponent(url.split(marker)[1]))
  if (paths.length > 0) await supabase.storage.from(bucket).remove(paths)
}
