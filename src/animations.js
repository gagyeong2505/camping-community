import { keyframes } from '@mui/material/styles'

// 움직임을 줄이도록 설정한 사용자에게는 애니메이션을 끈다.
export const reducedMotion = '@media (prefers-reduced-motion: reduce)'

export const easeOut = 'cubic-bezier(0.25, 1, 0.5, 1)'

export const heartPop = keyframes`
  0% { transform: scale(1); }
  40% { transform: scale(1.3); }
  100% { transform: scale(1); }
`

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
`
