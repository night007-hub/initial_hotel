import React, { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid2'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import PaymentDialog from '../components/PaymentDialog'
import { roomsById } from '../mockData'

export default function Booking() {
  const { state } = useLocation()
  const room = roomsById?.[state?.roomId]
  const [method, setMethod] = useState('upi')
  const [open, setOpen] = useState(false)
  const [success, setSuccess] = useState(false)

  const total = useMemo(() => room ? room.price * 2 + Math.round(room.price * 0.18) : 0, [room])

  const pay = () => {
    setSuccess(Math.random() > 0.3)
    setOpen(true)
  }

  if (!room) return <Container sx={{ py: 4 }}><Typography>Missing booking details.</Typography></Container>

  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={2}>
        <Grid xs={12} md={7}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={800} gutterBottom>Confirm Booking</Typography>
            <Typography>Hotel: {room.hotelName}</Typography>
            <Typography>Room: {room.type}</Typography>
            <Typography>Check-in: Tomorrow, 12:00 PM</Typography>
            <Typography>Check-out: +2 days, 11:00 AM</Typography>
          </Paper>

          <Paper sx={{ p: 2, mt: 2 }}>
            <Typography variant="h6" fontWeight={800} gutterBottom>Payment Options</Typography>
            <RadioGroup value={method} onChange={(e) => setMethod(e.target.value)}>
              <FormControlLabel value="upi" control={<Radio />} label="UPI" />
              <FormControlLabel value="card" control={<Radio />} label="Credit/Debit Card" />
              <FormControlLabel value="netbanking" control={<Radio />} label="Net Banking" />
            </RadioGroup>
            <Button onClick={pay} variant="contained">Pay Now</Button>
          </Paper>
        </Grid>
        <Grid xs={12} md={5}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={800} gutterBottom>Price Summary</Typography>
            <Stack spacing={1}>
              <Typography>₹{room.price} x 2 nights</Typography>
              <Typography>Taxes & Fees (18%)</Typography>
              <Divider />
              <Typography fontWeight={800}>Total: ₹{total}</Typography>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <PaymentDialog open={open} success={success} onClose={() => setOpen(false)} />
    </Container>
  )
} 
 