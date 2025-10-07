import React from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'

export default function About() {
  return (
    <Container sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={800}>About Nestoria</Typography>
        <Typography>We are a team of creators passionate about making travel simple, transparent, and delightful.</Typography>
        <Typography variant="h6">Our Goal</Typography>
        <Typography>To empower travelers and hosts with intuitive tools for discovering and managing stays, while maintaining trust and quality.</Typography>
        <Typography id="contact" variant="h6">Contact Us (The Creators)</Typography>
        <Typography>Email: creators@nestoria.com • Twitter: @nestoria</Typography>
      </Stack>
    </Container>
  )
} 