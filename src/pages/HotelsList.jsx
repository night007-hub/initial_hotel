import React from 'react'
import { useSearchParams } from 'react-router-dom'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import HotelCard from '../components/HotelCard'
import { hotels } from '../mockData'

export default function HotelsList() {
  const [params] = useSearchParams()
  const location = params.get('location')

  const filtered = hotels.filter(h => !location || h.location.toLowerCase().includes(location.toLowerCase()))

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h5" fontWeight={800} gutterBottom>Search Results</Typography>
      <Stack spacing={2}>
        {filtered.map(h => <HotelCard key={h.id} hotel={h} />)}
        {filtered.length === 0 && <Typography>No hotels found for your search.</Typography>}
      </Stack>
    </Container>
  )
} 