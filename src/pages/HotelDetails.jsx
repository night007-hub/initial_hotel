import React, { useState } from 'react'
import { useParams, Link as RouterLink } from 'react-router-dom'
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
import { hotels } from '../mockData'

export default function HotelDetails() {
  const { hotelId } = useParams()
  const hotel = hotels.find(h => h.id === hotelId)
  const [openAmenities, setOpenAmenities] = useState(false)

  if (!hotel) return <Container sx={{ py: 4 }}><Typography>Hotel not found.</Typography></Container>

  return (
    <Container sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Grid container spacing={2}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Grid key={i} xs={12} md={i === 0 ? 12 : 6}>
              <Box component="img" src={hotel.image} alt={hotel.name} sx={{ width: '100%', height: 260, objectFit: 'cover', borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
        <Grid container spacing={3}>
          <Grid xs={12} md={8}>
            <Typography variant="h4" fontWeight={800}>{hotel.name}</Typography>
            <Typography color="text.secondary">{hotel.address}</Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
              <Rating readOnly value={hotel.rating} precision={0.5} />
              <Typography>({hotel.reviews} reviews)</Typography>
            </Stack>
            <Typography sx={{ mt: 2 }}>{hotel.description}</Typography>

            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              {hotel.amenities.slice(0, 6).map((a, i) => (
                <Box key={i} sx={{ bgcolor: 'grey.100', px: 1.5, py: 0.5, borderRadius: 2, fontSize: 14 }}>{a}</Box>
              ))}
              <Button onClick={() => setOpenAmenities(true)} size="small">Show All</Button>
            </Stack>

            <Typography variant="h6" sx={{ mt: 3 }}>Where you'll be</Typography>
            <Box sx={{ mt: 1 }}>
              <iframe
                title="map"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: 8 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(hotel.address)}&output=embed`}
              />
            </Box>

            <Typography variant="h6" sx={{ mt: 3 }}>Hotel Policies & Rules</Typography>
            <Typography color="text.secondary">No smoking • No parties • Pets allowed on request • Government ID required at check-in.</Typography>
          </Grid>
          <Grid xs={12} md={4}>
            <Card sx={{ position: { md: 'sticky' }, top: { md: 24 } }}>
              <CardContent>
                <Typography variant="h6">Good to know</Typography>
                <Divider sx={{ my: 1.5 }} />
                <Stack spacing={1}>
                  <Typography>Check-in: {hotel.checkInTime}</Typography>
                  <Typography>Check-out: {hotel.checkOutTime}</Typography>
                  <Typography>Reception: {hotel.receptionist}</Typography>
                </Stack>
                <Divider sx={{ my: 1.5 }} />
                <Typography variant="h6" gutterBottom>Rooms Available</Typography>
                <Stack spacing={1}>
                  {hotel.rooms.map(r => (
                    <Stack key={r.id} direction="row" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography fontWeight={700}>{r.type}</Typography>
                        <Typography variant="body2" color="text.secondary">Rating: {r.rating}</Typography>
                      </Box>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography fontWeight={700}>₹{r.price}</Typography>
                        <Button component={RouterLink} to={`/rooms/${r.id}`} size="small" variant="contained">Select</Button>
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
                <Divider sx={{ my: 1.5 }} />
                <Stack direction="row" spacing={1} alignItems="center">
                  <Rating readOnly value={hotel.rating} precision={0.5} />
                  <Button size="small">Read Reviews</Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Stack>

      <AmenitiesDialog open={openAmenities} onClose={() => setOpenAmenities(false)} amenities={hotel.amenities} />
    </Container>
  )
} 