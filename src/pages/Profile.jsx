import React, { useContext, useState } from 'react'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid2'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import { AuthContext } from '../context/authContext'

export default function Profile() {
  const { user, login } = useContext(AuthContext)
  const [form, setForm] = useState({
    firstName: user?.name || '',
    lastName: '',
    gender: '',
    dob: '',
    mobile: '',
    email: user?.email || '',
    photo: ''
  })

  const onSave = () => login({ ...user, name: `${form.firstName} ${form.lastName}`.trim() || user?.name })

  return (
    <Container sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={800} gutterBottom>My Profile</Typography>
        <Grid container spacing={2}>
          <Grid xs={12} md={3}>
            <Stack alignItems="center" spacing={2}>
              <Avatar sx={{ width: 96, height: 96 }}>{form.firstName?.[0]?.toUpperCase() || 'U'}</Avatar>
              <Button variant="outlined" component="label">Upload Photo<input type="file" hidden onChange={e => setForm({ ...form, photo: e.target.files?.[0]?.name })} /></Button>
            </Stack>
          </Grid>
          <Grid xs={12} md={9}>
            <Grid container spacing={2}>
              <Grid xs={12} md={6}><TextField label="First Name" fullWidth value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /></Grid>
              <Grid xs={12} md={6}><TextField label="Last Name" fullWidth value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} /></Grid>
              <Grid xs={12} md={6}><TextField select label="Gender" fullWidth value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}><MenuItem value="Male">Male</MenuItem><MenuItem value="Female">Female</MenuItem><MenuItem value="Other">Other</MenuItem></TextField></Grid>
              <Grid xs={12} md={6}><TextField label="Date of Birth" type="date" fullWidth InputLabelProps={{ shrink: true }} value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} /></Grid>
              <Grid xs={12} md={6}><TextField label="Mobile (optional)" fullWidth value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} /></Grid>
              <Grid xs={12} md={6}><TextField label="Email" fullWidth value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Grid>
            </Grid>
            <Stack direction="row" justifyContent="flex-end" sx={{ mt: 2 }}>
              <Button onClick={onSave} variant="contained">Save Changes</Button>
            </Stack>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  )
} 