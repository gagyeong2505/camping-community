import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import '@fontsource/nanum-myeongjo/korean-400.css'
import '@fontsource/nanum-myeongjo/korean-700.css'
import './index.css'
import App from './App.jsx'
import CommunityProvider from './components/CommunityProvider.jsx'
import MockAuthProvider from './components/MockAuthProvider.jsx'
import theme from './theme.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <MockAuthProvider>
          <CommunityProvider>
            <App />
          </CommunityProvider>
        </MockAuthProvider>
      </HashRouter>
    </ThemeProvider>
  </StrictMode>,
)
