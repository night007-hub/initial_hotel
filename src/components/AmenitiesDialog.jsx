import React from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'

export default function AmenitiesDialog({ open, onClose, amenities = [] }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Amenities</DialogTitle>
      <DialogContent>
        <List>
          {amenities.map((a, i) => (
            <ListItem key={i}>
              <ListItemIcon><CheckCircleOutlineRoundedIcon color="success" /></ListItemIcon>
              <ListItemText primary={a} />
            </ListItem>
          ))}
        </List>
      </DialogContent>
    </Dialog>
  )
} 