import { Outlet, Link } from 'react-router-dom'
import { AppBar, Box, Container, Toolbar, Typography } from '@mui/material'

export default function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component={Link} to="/" color="inherit" sx={{ textDecoration: 'none' }}>
            Заказы на статьи
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth={false} disableGutters sx={{ py: 3, px: 3, flex: 1 }}>
        <Outlet />
      </Container>
      <Box component="footer" sx={{ py: 2, textAlign: 'center', color: 'text.secondary' }}>
        <Typography variant="body2">SPA Test • {new Date().getFullYear()}</Typography>
      </Box>
    </Box>
  )
}
