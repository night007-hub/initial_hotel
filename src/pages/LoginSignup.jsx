import React, { useContext, useState } from 'react'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import GoogleIcon from '@mui/icons-material/Google'
import MenuItem from '@mui/material/MenuItem'
import { AuthContext } from '../context/authContext'
import { useNavigate } from 'react-router-dom'

export default function LoginSignup() {
  const [tab, setTab] = useState(0)
  const [role, setRole] = useState('customer')
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const onAuth = (name = 'Alex') => {
    login({ name, email: 'alex@example.com', role })
    navigate('/')
  }

  return (
    <Container sx={{ py: 6, maxWidth: 560 }}>
      <Paper sx={{ p: 3 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="auth methods" variant="fullWidth">
          <Tab label="Email & Password" />
          <Tab label="Phone & OTP" />
          <Tab label="Google" />
        </Tabs>
        <Divider sx={{ my: 2 }} />

        {tab === 0 && (
          <Stack spacing={2}>
            <TextField label="Email" fullWidth />
            <TextField label="Password" type="password" fullWidth />
            <TextField select label="Role" value={role} onChange={(e) => setRole(e.target.value)}>
              <MenuItem value="customer">Customer</MenuItem>
              <MenuItem value="host">Host / Business</MenuItem>
            </TextField>
            <Button onClick={() => onAuth()} variant="contained">Continue</Button>
          </Stack>
        )}

        {tab === 1 && (
          <Stack spacing={2}>
            <TextField label="Phone Number" fullWidth />
            <Stack direction="row" spacing={1}>
              {Array.from({ length: 6 }).map((_, i) => (
                <TextField key={i} inputProps={{ maxLength: 1, inputMode: 'numeric' }} label={`OTP ${i+1}`} sx={{ width: 64 }} />
              ))}
            </Stack>
            <TextField select label="Role" value={role} onChange={(e) => setRole(e.target.value)}>
              <MenuItem value="customer">Customer</MenuItem>
              <MenuItem value="host">Host / Business</MenuItem>
            </TextField>
            <Button onClick={() => onAuth()} variant="contained">Verify & Continue</Button>
          </Stack>
        )}

        {tab === 2 && (
          <Stack spacing={2}>
            <Button startIcon={<GoogleIcon />} variant="outlined" onClick={() => onAuth('Google User')}>Continue with Google</Button>
            <TextField select label="Role" value={role} onChange={(e) => setRole(e.target.value)}>
              <MenuItem value="customer">Customer</MenuItem>
              <MenuItem value="host">Host / Business</MenuItem>
            </TextField>
          </Stack>
        )}
      </Paper>
    </Container>
  )
} 