import React, { useState } from 'react'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

export default function MyNestsCustomer() {
  const [tab, setTab] = useState(0)
  return (
    <Container sx={{ py: 4 }}>
      <Paper sx={{ p: 2 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="Previously Visited" />
          <Tab label="Wishlist" />
          <Tab label="Favourites" />
        </Tabs>
        <Box sx={{ mt: 2 }}>
          {tab === 0 && <Typography>List of previously visited stays will appear here.</Typography>}
          {tab === 1 && <Typography>Your wishlist appears here.</Typography>}
          {tab === 2 && <Typography>Your favourites appear here.</Typography>}
        </Box>
      </Paper>
    </Container>
  )
} 