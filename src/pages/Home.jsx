import React, { useContext } from 'react'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import SearchBar from '../components/SearchBar'
import { AuthContext } from '../context/authContext'
import { Link as RouterLink } from 'react-router-dom'

export default function Home() {
  const { user } = useContext(AuthContext)

  return (
    <>
      <Box sx={{ bgcolor: 'white', borderBottom: '1px solid', borderColor: 'divider', py: { xs: 4, md: 8 } }}>
        <Container>
          <Stack spacing={3} alignItems="center">
            <Typography variant="h4" textAlign="center" fontWeight={800}>Find your perfect nest</Typography>
            <Box sx={{ width: '100%', maxWidth: 1100 }}>
              <SearchBar />
            </Box>
            {!!user && (
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button component={RouterLink} to="/my-nests" variant="outlined">My Nests</Button>
                <Button component={RouterLink} to="/profile" variant="outlined">My Profile</Button>
                <Button component={RouterLink} to="/login" variant="contained">Join Us</Button>
              </Stack>
            )}
          </Stack>
        </Container>
      </Box>
      <Container>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center" sx={{ py: 6 }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" fontWeight={800} gutterBottom>For Businesses</Typography>
            <Typography color="text.secondary" paragraph>
              Reach millions of travelers by listing your property on Nestoria. Our partner tools make it easy to manage rooms, track performance, and verify your hotel in minutes.
            </Typography>
            <Button component={RouterLink} to="/login" variant="contained">Why list with us?</Button>
          </Box>
          <Box sx={{ flex: 1, width: '100%', aspectRatio: '16/9', bgcolor: 'grey.100', borderRadius: 3 }} />
        </Stack>
      </Container>
    </>
  )
} 