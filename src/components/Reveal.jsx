import Box from '@mui/material/Box'
import useInView from '../hooks/useInView.js'
import { easeOut, reducedMotion } from '../animations.js'

// 화면에 들어오면 아래에서 16px 올라오며 나타난다.
function Reveal({ children, delay = 0, sx }) {
  const [ref, inView] = useInView()
  return (
    <Box
      ref={ref}
      sx={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(16px)',
        transition: `opacity 0.8s ${easeOut} ${delay}s, transform 0.8s ${easeOut} ${delay}s`,
        [reducedMotion]: { opacity: 1, transform: 'none', transition: 'none' },
        ...sx,
      }}
    >
      {children}
    </Box>
  )
}

export default Reveal
