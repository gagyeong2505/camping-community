import { createTheme } from '@mui/material/styles'

// 숲 초록 + 모닥불 주황. 값의 근거는 references/camping-community/planning.md 5장.
// 주황 #E2631F는 흰 글씨 대비가 3.48:1이라 버튼 배경(main)은 #C2541A로 진하게 하고,
// 원래 주황은 하트처럼 글자가 아닌 곳(light)에만 쓴다.
const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#3E7A57', light: '#EEF5F0', contrastText: '#FFFFFF' },
        secondary: { main: '#C2541A', light: '#E2631F', contrastText: '#FFFFFF' },
        error: { main: '#C93A3A' },
        background: { default: '#FBF8F4', paper: '#FFFFFF' },
        text: { primary: '#2E2B22', secondary: '#6C675E' },
        divider: '#E4DDD1',
        sand: { main: '#EFE6D8', contrastText: '#2E2B22' },
        hero: {
          // 사진 위 글씨가 읽히도록 왼쪽과 아래를 어둡게 한다.
          overlay:
            'linear-gradient(90deg, rgba(16, 20, 14, 0.78) 0%, rgba(16, 20, 14, 0.35) 55%, rgba(16, 20, 14, 0.1) 100%), linear-gradient(180deg, rgba(16, 20, 14, 0) 45%, rgba(16, 20, 14, 0.55) 100%)',
          cardOverlay: 'linear-gradient(180deg, rgba(16, 20, 14, 0) 40%, rgba(16, 20, 14, 0.75) 100%)',
          text: '#FBF8F4',
          hover: 'rgba(251, 248, 244, 0.12)',
        },
      },
    },
    dark: {
      palette: {
        primary: { main: '#7DBE95', light: '#24372B', contrastText: '#1A1C17' },
        secondary: { main: '#F28A4C', light: '#F28A4C', contrastText: '#1A1C17' },
        error: { main: '#F08080' },
        background: { default: '#1A1C17', paper: '#23261F' },
        text: { primary: '#F1EDE4', secondary: '#B5AFA3' },
        divider: '#3A3D35',
        sand: { main: '#3A352C', contrastText: '#F1EDE4' },
        hero: {
          overlay:
            'linear-gradient(90deg, rgba(10, 12, 9, 0.85) 0%, rgba(10, 12, 9, 0.45) 55%, rgba(10, 12, 9, 0.2) 100%), linear-gradient(180deg, rgba(10, 12, 9, 0) 45%, rgba(10, 12, 9, 0.65) 100%)',
          cardOverlay: 'linear-gradient(180deg, rgba(10, 12, 9, 0.1) 30%, rgba(10, 12, 9, 0.8) 100%)',
          text: '#F1EDE4',
          hover: 'rgba(241, 237, 228, 0.12)',
        },
      },
    },
  },
  typography: {
    fontFamily:
      '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif',
    h1: { fontSize: '2rem', fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.02em' },
    h2: { fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.35, letterSpacing: '-0.01em' },
    h3: { fontSize: '1.125rem', fontWeight: 700, lineHeight: 1.4 },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontSize: '0.8125rem' },
    overline: { fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', lineHeight: 1.6 },
    button: { fontWeight: 600, textTransform: 'none' },
    // 히어로 감성 카피
    display: {
      fontFamily: '"Nanum Myeongjo", serif',
      fontSize: 'clamp(1.75rem, 4.5vw, 2.5rem)',
      fontWeight: 700,
      lineHeight: 1.4,
    },
  },
  shape: { borderRadius: 16 },
  spacing: 8,
  components: {
    MuiTypography: {
      defaultProps: { variantMapping: { display: 'p' } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, transition: 'background-color 0.2s, color 0.2s, border-color 0.2s' },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 999, fontWeight: 500 } },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: { root: { borderRadius: 16 } },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { transition: 'color 0.2s' } },
    },
  },
})

export default theme
