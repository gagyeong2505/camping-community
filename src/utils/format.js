const pad = (value) => String(value).padStart(2, '0')

export function formatDate(iso) {
  const date = new Date(iso)
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`
}

// 일주일 안이면 "3시간 전"처럼, 그보다 오래되면 날짜로 보여 준다.
export function formatRelative(iso) {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (minutes < 1) return '방금'
  if (minutes < 60) return `${minutes}분 전`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}시간 전`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}일 전`
  return formatDate(iso)
}

export const formatCount = (value) => value.toLocaleString('ko-KR')

export const profilePath = (nickname) => `/users/${encodeURIComponent(nickname)}`

export const excerpt = (content, length = 90) => {
  const text = content.replace(/\s+/g, ' ').trim()
  return text.length > length ? `${text.slice(0, length)}…` : text
}
