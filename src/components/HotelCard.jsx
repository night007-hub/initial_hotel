import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Rating from '@mui/material/Rating'
import Button from '@mui/material/Button'
import { Link as RouterLink } from 'react-router-dom'

export default function HotelCard({ hotel }) {
  return (
    <Card sx={{ display: 'flex', overflow: 'hidden' }}>
      <CardMedia component="img" image={hotel.image} alt={hotel.name} sx={{ width: { xs: 140, sm: 220 }, height: '100%', objectFit: 'cover' }} />
      <CardContent sx={{ flex: 1 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={1}>
          <Box>
            <Typography variant="h6" fontWeight={700}>{hotel.name}</Typography>
            <Typography variant="body2" color="text.secondary">{hotel.location}</Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
              <Rating size="small" readOnly precision={0.5} value={hotel.rating} />
              <Typography variant="body2">({hotel.reviews} reviews)</Typography>
            </Stack>
          </Box>
          <Stack alignItems={{ xs: 'flex-start', sm: 'flex-end' }}>
            <Typography variant="h6">₹{hotel.price}</Typography>
            <Typography variant="body2" color="text.secondary">per night</Typography>
          </Stack>
        </Stack>
        <Typography variant="body2" sx={{ mt: 1 }}>{hotel.features}</Typography>
        <Stack direction="row" justifyContent="flex-end" sx={{ mt: 2 }}>
          <Button component={RouterLink} to={`/hotels/${hotel.id}`} variant="contained">View</Button>
        </Stack>
      </CardContent>
    </Card>
  )
} 