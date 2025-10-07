import React, { useState } from 'react'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid2'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import { useNavigate } from 'react-router-dom'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import dayjs from 'dayjs'

export default function SearchBar() {
  const navigate = useNavigate()
  const [query, setQuery] = useState({
    location: '',
    checkIn: dayjs().add(1, 'day'),
    checkOut: dayjs().add(3, 'day'),
    rooms: 1,
    guests: 2,
  })

  const onSearch = () => {
    const params = new URLSearchParams({
      location: query.location,
      checkIn: query.checkIn?.toISOString() || '',
      checkOut: query.checkOut?.toISOString() || '',
      rooms: String(query.rooms),
      guests: String(query.guests)
    })
    navigate(`/hotels?${params.toString()}`)
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Paper elevation={3} sx={{ p: 2, borderRadius: 3 }}>
        <Grid container spacing={1}>
          <Grid xs={12} md={3}>
            <TextField fullWidth label="Where" placeholder="City / Location" value={query.location} onChange={(e) => setQuery({ ...query, location: e.target.value })} />
          </Grid>
          <Grid xs={6} md={2.5}>
            <DatePicker label="Check-in" value={query.checkIn} onChange={(v) => setQuery({ ...query, checkIn: v })} slotProps={{ textField: { fullWidth: true } }} />
          </Grid>
          <Grid xs={6} md={2.5}>
            <DatePicker label="Check-out" value={query.checkOut} onChange={(v) => setQuery({ ...query, checkOut: v })} slotProps={{ textField: { fullWidth: true } }} />
          </Grid>
          <Grid xs={6} md={2}>
            <TextField select fullWidth label="Rooms" value={query.rooms} onChange={(e) => setQuery({ ...query, rooms: Number(e.target.value) })}>
              {[1,2,3,4,5].map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid xs={6} md={2}>
            <TextField select fullWidth label="Guests" value={query.guests} onChange={(e) => setQuery({ ...query, guests: Number(e.target.value) })}>
              {[1,2,3,4,5,6,7,8].map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid xs={12} md="auto">
            <Button onClick={onSearch} variant="contained" size="large" sx={{ height: '100%', minWidth: 140 }}>Search</Button>
          </Grid>
        </Grid>
      </Paper>
    </LocalizationProvider>
  )
} 