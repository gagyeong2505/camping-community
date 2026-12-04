import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import MyPage from './pages/MyPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import PostDetailPage from './pages/PostDetailPage.jsx'
import PostEditorPage from './pages/PostEditorPage.jsx'
import PostListPage from './pages/PostListPage.jsx'
import ProfileEditPage from './pages/ProfileEditPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import SignupPage from './pages/SignupPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="posts" element={<PostListPage />} />
        <Route path="posts/:id" element={<PostDetailPage />} />
        <Route path="posts/:id/edit" element={<RequireAuth><PostEditorPage /></RequireAuth>} />
        <Route path="write" element={<RequireAuth><PostEditorPage /></RequireAuth>} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
        <Route path="users/:nickname" element={<ProfilePage />} />
        <Route path="me" element={<RequireAuth><MyPage /></RequireAuth>} />
        <Route path="me/edit" element={<RequireAuth><ProfileEditPage /></RequireAuth>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
