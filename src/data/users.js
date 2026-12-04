// 목업 회원. 이메일 같은 비공개 정보는 두지 않는다.
export const USERS = [
  { id: 'u1', nickname: '숲속다람쥐', bio: '주말마다 숲으로 도망가는 직장인 캠퍼', styles: ['오토캠핑', '숲'], joinedAt: '2025-04-12' },
  { id: 'u2', nickname: '불멍장인', bio: '장작 고르는 데 30분 쓰는 사람', styles: ['솔캠', '겨울캠핑'], joinedAt: '2024-10-02' },
  { id: 'u3', nickname: '백패커J', bio: '가방 하나로 산에 오릅니다', styles: ['백패킹', '미니멀', '산'], joinedAt: '2025-01-20' },
  { id: 'u4', nickname: '차박하는곰', bio: '트렁크 열면 바다', styles: ['차박', '바다'], joinedAt: '2025-06-30' },
  { id: 'u5', nickname: '캠핑초보리', bio: '올해 첫 텐트를 샀어요', styles: ['오토캠핑', '아이와함께'], joinedAt: '2026-09-08' },
  { id: 'u6', nickname: '계곡캠퍼', bio: '여름엔 계곡, 겨울엔 난로', styles: ['계곡', '반려견동반'], joinedAt: '2025-08-15' },
]

// "회원 보기"로 전환했을 때 로그인한 것으로 보여 줄 회원
export const CURRENT_USER_ID = 'u1'

export const getUser = (id) => USERS.find((user) => user.id === id)

export const getUserByNickname = (nickname) => USERS.find((user) => user.nickname === nickname)
