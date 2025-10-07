import React from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import CancelRoundedIcon from '@mui/icons-material/CancelRounded'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export default function PaymentDialog({ open, success, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{success ? 'Payment Successful' : 'Payment Failed'}</DialogTitle>
      <DialogContent>
        <Stack alignItems="center" gap={1} sx={{ py: 2 }}>
          {success ? (
            <CheckCircleRoundedIcon color="success" sx={{ fontSize: 64 }} />
          ) : (
            <CancelRoundedIcon color="error" sx={{ fontSize: 64 }} />
          )}
          <Typography>{success ? 'Your booking is confirmed.' : 'There was an issue processing your payment.'}</Typography>
        </Stack>
      </DialogContent>
      <DialogActions>
        {!success && <Button onClick={onClose} variant="outlined">Retry</Button>}
        <Button onClick={onClose} variant="contained">Close</Button>
      </DialogActions>
    </Dialog>
  )
} 