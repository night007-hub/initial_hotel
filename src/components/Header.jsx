import React, { useContext, useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Avatar from '@mui/material/Avatar'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Divider from '@mui/material/Divider'
import Tooltip from '@mui/material/Tooltip'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import { AuthContext } from '../context/authContext'

export default function Header() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState(null)

  const open = Boolean(anchorEl)
  const handleOpen = (e) => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)

  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ gap: 2 }}>
        <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
          <HomeRoundedIcon color="primary" sx={{ mr: 1 }} />
          <Typography variant="h6" fontWeight={800}>Nestoria</Typography>
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        {!user && (
          <Box display="flex" gap={1}>
            <Button component={RouterLink} to="/login" variant="outlined">Login</Button>
            <Button component={RouterLink} to="/login" variant="contained">Sign Up</Button>
          </Box>
        )}
        {!!user && (
          <Box display="flex" alignItems="center" gap={1}>
            <Tooltip title="Account">
              <IconButton onClick={handleOpen} size="small">
                <Avatar sx={{ bgcolor: 'primary.main' }}>{user.name?.[0]?.toUpperCase() || 'U'}</Avatar>
              </IconButton>
            </Tooltip>
            <Menu anchorEl={anchorEl} open={open} onClose={handleClose} onClick={handleClose} transformOrigin={{ horizontal: 'right', vertical: 'top' }} anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}>
              <MenuItem onClick={() => navigate('/profile')}>My Profile</MenuItem>
              <MenuItem onClick={() => navigate('/my-nests')}>My Nests</MenuItem>
              <Divider />
              <MenuItem onClick={() => { logout(); navigate('/') }}>Logout</MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  )
} 