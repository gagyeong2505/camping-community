// 목업 댓글. parentId가 있으면 답글(1단계까지만), isDeleted면 "삭제된 댓글입니다"로 보인다.
export const COMMENTS = [
  { id: 'c1', postId: 1, parentId: null, authorId: 'u5', content: '사진만 봐도 장작 냄새가 나는 것 같아요. 사이트 번호 알 수 있을까요?', likeCount: 3, createdAt: '2026-12-02T21:40:00+09:00' },
  { id: 'c2', postId: 1, parentId: 'c1', authorId: 'u2', content: '숲 안쪽 B구역이었어요! 안쪽일수록 조용해요.', likeCount: 2, createdAt: '2026-12-02T21:55:00+09:00' },
  { id: 'c3', postId: 1, parentId: 'c1', authorId: 'u5', content: '@불멍장인 감사합니다. 다음 달에 예약해 볼게요', likeCount: 1, createdAt: '2026-12-02T22:10:00+09:00' },
  { id: 'c4', postId: 1, parentId: null, authorId: 'u3', content: '겨울에 저 정도 불이면 장작 몇 묶음 쓰셨어요?', likeCount: 4, createdAt: '2026-12-02T22:05:00+09:00' },
  { id: 'c5', postId: 1, parentId: 'c4', authorId: 'u2', content: '세 묶음이요. 새벽에 한 번 더 피웠어요.', likeCount: 1, createdAt: '2026-12-02T22:30:00+09:00' },
  { id: 'c6', postId: 1, parentId: 'c4', authorId: 'u1', content: '저도 궁금했는데 세 묶음이면 넉넉하네요.', likeCount: 0, createdAt: '2026-12-02T22:41:00+09:00', updatedAt: '2026-12-02T22:45:00+09:00' },
  { id: 'c7', postId: 1, parentId: 'c4', authorId: 'u6', content: '@숲속다람쥐 저는 네 묶음 써도 부족했어요 ㅎㅎ', likeCount: 2, createdAt: '2026-12-02T23:00:00+09:00' },
  { id: 'c8', postId: 1, parentId: 'c4', authorId: 'u4', content: '장작은 캠핑장에서 사셨어요?', likeCount: 0, createdAt: '2026-12-02T23:12:00+09:00' },
  { id: 'c9', postId: 1, parentId: 'c4', authorId: 'u2', content: '@차박하는곰 네, 관리동에서 팔아요.', likeCount: 1, createdAt: '2026-12-02T23:20:00+09:00' },
  { id: 'c10', postId: 1, parentId: null, authorId: 'u6', content: '', isDeleted: true, likeCount: 0, createdAt: '2026-12-03T08:40:00+09:00' },
  { id: 'c11', postId: 1, parentId: 'c10', authorId: 'u4', content: '그래도 사진은 정말 멋지네요.', likeCount: 0, createdAt: '2026-12-03T09:00:00+09:00' },
  { id: 'c12', postId: 1, parentId: null, authorId: 'u1', content: '불멍 사진 배경화면으로 쓰고 싶어요 🔥', likeCount: 5, createdAt: '2026-12-03T10:15:00+09:00' },
  { id: 'c13', postId: 1, parentId: null, authorId: 'u2', content: '다들 감사해요. 다음엔 겨울 장비 정리도 올릴게요!', likeCount: 6, createdAt: '2026-12-03T11:00:00+09:00' },

  { id: 'c20', postId: 14, parentId: null, authorId: 'u2', content: '영하 5도면 컴포트 0도 침낭은 조금 부족해요. 매트를 두 장 겹치고 침낭 안에 라이너를 넣어 보세요.', likeCount: 6, createdAt: '2026-12-03T13:10:00+09:00' },
  { id: 'c21', postId: 14, parentId: 'c20', authorId: 'u5', content: '라이너는 생각 못 했어요. 감사합니다!', likeCount: 1, createdAt: '2026-12-03T13:30:00+09:00' },
  { id: 'c22', postId: 14, parentId: null, authorId: 'u3', content: '핫팩은 발 쪽에 넣으면 좋아요.', likeCount: 3, createdAt: '2026-12-03T14:00:00+09:00' },

  { id: 'c30', postId: 3, parentId: null, authorId: 'u1', content: '일출 사진 어느 쪽에서 찍으셨어요?', likeCount: 1, createdAt: '2026-11-29T10:00:00+09:00' },
  { id: 'c31', postId: 3, parentId: 'c30', authorId: 'u4', content: '주차장 끝 방파제 쪽이에요!', likeCount: 2, createdAt: '2026-11-29T10:30:00+09:00' },

  { id: 'c40', postId: 18, parentId: null, authorId: 'u5', content: '이 글 보고 경보기 샀어요.', likeCount: 4, createdAt: '2026-11-22T09:00:00+09:00' },
  { id: 'c41', postId: 18, parentId: null, authorId: 'u1', content: '저는 머리맡 높이에 걸어 둬요. 좋은 정리 감사합니다.', likeCount: 2, createdAt: '2026-11-22T12:00:00+09:00' },

  { id: 'c50', postId: 2, parentId: null, authorId: 'u5', content: '사이트 간격 넓은 곳 찾고 있었는데 감사해요.', likeCount: 1, createdAt: '2026-12-01T12:00:00+09:00' },
  { id: 'c60', postId: 7, parentId: null, authorId: 'u1', content: '비교 사진 덕분에 고르기 쉬워졌어요.', likeCount: 2, createdAt: '2026-11-30T15:00:00+09:00' },
  { id: 'c70', postId: 11, parentId: null, authorId: 'u6', content: '무쇠팬 시즈닝은 어떻게 하세요?', likeCount: 0, createdAt: '2026-12-03T09:00:00+09:00' },
  { id: 'c80', postId: 16, parentId: null, authorId: 'u2', content: '예약 사이트 필터에 반려견 항목이 있는 곳이 많아요.', likeCount: 2, createdAt: '2026-11-25T12:00:00+09:00' },
  { id: 'c90', postId: 20, parentId: null, authorId: 'u2', content: '장작 좋은 거 쓰셨네요. 불 색이 예뻐요.', likeCount: 1, createdAt: '2026-12-02T23:30:00+09:00' },
  { id: 'c95', postId: 5, parentId: null, authorId: 'u4', content: '별 사진 정말 멋져요.', likeCount: 1, createdAt: '2026-11-23T08:00:00+09:00' },
]

export const INITIAL_LIKED_COMMENT_IDS = ['c2', 'c13', 'c31']
