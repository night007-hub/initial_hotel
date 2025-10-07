import React from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Stack from '@mui/material/Stack'

export default function Terms() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={800} gutterBottom>Terms of Service</Typography>
      <Typography color="text.secondary" paragraph>By using Nestoria, you agree to the following terms and conditions.</Typography>

      <Stack spacing={1} sx={{ my: 2 }}>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>What is the cancellation policy?</AccordionSummary>
          <AccordionDetails>Cancellation policies vary by property. Please review during booking.</AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>How are payments processed?</AccordionSummary>
          <AccordionDetails>Payments are securely handled by our payment partners. We do not store full card details.</AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>How do I contact support?</AccordionSummary>
          <AccordionDetails>You can reach our customer service at support@nestoria.com</AccordionDetails>
        </Accordion>
      </Stack>

      <Typography variant="h6">Customer Service</Typography>
      <Typography>Email: support@nestoria.com • Phone: +91 90000 00000</Typography>
    </Container>
  )
} 