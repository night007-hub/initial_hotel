import React from 'react'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid2'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import { hotels } from '../mockData'

export default function MyNestsHost() {
  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={2}>
        <Grid xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={800}>My Hotels</Typography>
            <List>
              {hotels.map(h => (
                <ListItem key={h.id} secondaryAction={<Button size="small" variant="outlined">Manage</Button>}>
                  <ListItemText primary={h.name} secondary={`${h.location} • ₹${h.price}/night • ${h.rating}★`} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
        <Grid xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={800}>Room Details</Typography>
            <Typography color="text.secondary">View and edit room types, pricing, and amenities.</Typography>
            <Button sx={{ mt: 1 }} variant="outlined">Manage Rooms</Button>
          </Paper>
        </Grid>
        <Grid xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={800}>Employee Details</Typography>
            <Typography color="text.secondary">Add employees and assign roles for property management.</Typography>
            <Button sx={{ mt: 1 }} variant="outlined">Manage Employees</Button>
          </Paper>
        </Grid>
        <Grid xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={800}>Hotel Verification</Typography>
            <Typography color="text.secondary">Verify location and documents to boost visibility.</Typography>
            <Button sx={{ mt: 1 }} variant="contained">Start Verification</Button>
          </Paper>
        </Grid>
        <Grid xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={800}>Availability & Bookings</Typography>
            <Divider sx={{ my: 1 }} />
            <Typography color="text.secondary">Manage room availability calendar and view customer booking details.</Typography>
            <Button sx={{ mt: 1 }} variant="outlined">Open Calendar</Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
} 