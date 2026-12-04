import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import CloseIcon from '@mui/icons-material/Close'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import LogoutIcon from '@mui/icons-material/Logout'
import MenuIcon from '@mui/icons-material/Menu'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import SearchIcon from '@mui/icons-material/Search'
import DraftBar from './DraftBar.jsx'
import SearchDialog from './SearchDialog.jsx'
import UserAvatar from './UserAvatar.jsx'
import useMockAuth from '../hooks/useMockAuth.js'
import { CATEGORIES } from '../data/categories.js'
import { profilePath } from '../utils/format.js'

function Logo() {
  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label="모닥불 홈"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'text.primary', textDecoration: 'none' }}
    >
      <LocalFireDepartmentIcon sx={{ color: 'secondary.light' }} />
      <Typography component="span" sx={{ fontFamily: '"Nanum Myeongjo", serif', fontWeight: 700, fontSize: '1.375rem' }}>
        모닥불
      </Typography>
    </Box>
  )
}

function AppHeader() {
  const { user, isMember, signOut } = useMockAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const activeCategory = location.pathname === '/posts' ? new URLSearchParams(location.search).get('category') : null

  const logout = () => {
    setMenuAnchor(null)
    signOut()
    navigate('/')
  }

  return (
    <>
      <DraftBar />
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          top: 0,
          bgcolor: 'background.default',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1, minHeight: { xs: 60, md: 68 } }}>
            <IconButton
              onClick={() => setDrawerOpen(true)}
              aria-label="메뉴 열기"
              edge="start"
              sx={{ display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Logo />

            <Box component="nav" aria-label="카테고리" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, ml: 4 }}>
              {CATEGORIES.map((category) => {
                const active = activeCategory === category.slug
                return (
                  <Button
                    key={category.slug}
                    component={RouterLink}
                    to={`/posts?category=${category.slug}`}
                    color="inherit"
                    aria-current={active ? 'page' : undefined}
                    sx={{
                      px: 1.5,
                      color: active ? 'primary.main' : 'text.secondary',
                      fontWeight: active ? 700 : 600,
                      '&:hover': { color: 'text.primary' },
                    }}
                  >
                    {category.short}
                  </Button>
                )
              })}
            </Box>

            <Box sx={{ flex: 1 }} />
            <IconButton onClick={() => setSearchOpen(true)} aria-label="검색">
              <SearchIcon />
            </IconButton>
            {isMember ? (
              <>
                <IconButton
                  onClick={(event) => setMenuAnchor(event.currentTarget)}
                  aria-label="내 메뉴"
                  aria-haspopup="menu"
                  aria-expanded={Boolean(menuAnchor)}
                  sx={{ p: 0.5 }}
                >
                  <UserAvatar user={user} size={34} />
                </IconButton>
                <Menu
                  anchorEl={menuAnchor}
                  open={Boolean(menuAnchor)}
                  onClose={() => setMenuAnchor(null)}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  slotProps={{ paper: { sx: { mt: 1, minWidth: 180, borderRadius: 3 } } }}
                >
                  <Box sx={{ px: 2, py: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {user.nickname}
                    </Typography>
                  </Box>
                  <Divider />
                  <MenuItem component={RouterLink} to="/me" onClick={() => setMenuAnchor(null)}>
                    마이페이지
                  </MenuItem>
                  <MenuItem component={RouterLink} to={profilePath(user.nickname)} onClick={() => setMenuAnchor(null)}>
                    내 공개 프로필
                  </MenuItem>
                  <MenuItem component={RouterLink} to="/me/edit" onClick={() => setMenuAnchor(null)}>
                    프로필 편집
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={logout}>로그아웃</MenuItem>
                </Menu>
              </>
            ) : (
              <Button
                component={RouterLink}
                to="/login"
                state={{ from: location }}
                variant="outlined"
                sx={{ ml: 0.5, flexShrink: 0 }}
              >
                로그인
              </Button>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} slotProps={{ paper: { sx: { width: 280 } } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Logo />
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="메뉴 닫기">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List component="nav" aria-label="카테고리" onClick={() => setDrawerOpen(false)}>
          <ListItemButton component={RouterLink} to="/posts">
            <ListItemText primary="전체 글" />
          </ListItemButton>
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            return (
              <ListItemButton key={category.slug} component={RouterLink} to={`/posts?category=${category.slug}`} selected={activeCategory === category.slug}>
                <ListItemIcon sx={{ minWidth: 40, color: 'primary.main' }}>
                  <Icon />
                </ListItemIcon>
                <ListItemText primary={category.label} />
              </ListItemButton>
            )
          })}
          <Divider sx={{ my: 1 }} />
          {isMember ? (
            <>
              <ListItemButton component={RouterLink} to="/me">
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <PersonOutlineOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary="마이페이지" />
              </ListItemButton>
              <ListItemButton onClick={logout}>
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <LogoutIcon />
                </ListItemIcon>
                <ListItemText primary="로그아웃" />
              </ListItemButton>
            </>
          ) : (
            <ListItemButton component={RouterLink} to="/signup">
              <ListItemText primary="회원가입" />
            </ListItemButton>
          )}
        </List>
      </Drawer>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

export default AppHeader
