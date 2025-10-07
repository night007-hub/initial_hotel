import React, { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Rating from '@mui/material/Rating'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import AmenitiesDialog from '../components/AmenitiesDialog'
import { roomsById } from '../mockData'

export default function RoomDetails() {
  const { roomId } = useParams()
  const room = roomsById[roomId]
  const navigate = useNavigate()
  const [openAmenities, setOpenAmenities] = useState(false)

  const total = useMemo(() => room ? room.price * 2 + Math.round(room.price * 0.18) : 0, [room])

  if (!room) return <Container sx={{ py: 4 }}><Typography>Room not found.</Typography></Container>

  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={3}>
        <Grid xs={12} md={8}>
          <Grid container spacing={1}>
            {room.images.map((src, i) => (
              <Grid key={i} xs={12} md={i === 0 ? 12 : 6}>
                <Box component="img" src={src} alt={room.type} sx={{ width: '100%', height: 260, objectFit: 'cover', borderRadius: 2 }} />
              </Grid>
            ))}
          </Grid>
          <Typography variant="h4" fontWeight={800} sx={{ mt: 2 }}>{room.type}</Typography>
          <Typography color="text.secondary">{room.hotelName} • {room.hotelLocation}</Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
            <Rating readOnly value={room.rating} precision={0.5} />
          </Stack>
          <Typography sx={{ mt: 2 }}>{room.description}</Typography>

          <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap' }}>
            {room.amenities.slice(0, 6).map((a, i) => (
              <Box key={i} sx={{ bgcolor: 'grey.100', px: 1.5, py: 0.5, borderRadius: 2, fontSize: 14 }}>{a}</Box>
            ))}
            <Button onClick={() => setOpenAmenities(true)} size="small">Show All</Button>
          </Stack>
        </Grid>
        <Grid xs={12} md={4}>
          <Card sx={{ position: { md: 'sticky' }, top: { md: 24 } }}>
            <CardContent>
              <Typography variant="h6">Booking Summary</Typography>
              <Divider sx={{ my: 1.5 }} />
              <Stack spacing={1}>
                <Typography>Room Type: {room.type}</Typography>
                <Typography>Price: ₹{room.price} / night</Typography>
                <Typography>Nights: 2</Typography>
                <Typography>Taxes: 18%</Typography>
                <Divider />
                <Typography fontWeight={800}>Total: ₹{total}</Typography>
              </Stack>
              <Button onClick={() => navigate('/booking', { state: { roomId } })} fullWidth sx={{ mt: 2 }} variant="contained">Book Room</Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <AmenitiesDialog open={openAmenities} onClose={() => setOpenAmenities(false)} amenities={[...room.amenities, ...room.services]} />
    </Container>
  )
} 