import React from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', py: 4, mt: 4 }}>
      <Container>
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" justifyContent="space-between" gap={2}>
          <Stack direction="row" spacing={3}>
            <Link component={RouterLink} to="/about" underline="hover">About Us</Link>
            <Link component={RouterLink} to="/about#contact" underline="hover">Contact Us</Link>
            <Link component={RouterLink} to="/terms" underline="hover">Terms & Conditions</Link>
          </Stack>
          <Typography variant="body2" color="text.secondary">©2025 Nestoria Inc.</Typography>
        </Stack>
      </Container>
    </Box>
  )
} 