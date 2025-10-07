import React, { useMemo, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import HotelsList from './pages/HotelsList'
import HotelDetails from './pages/HotelDetails'
import RoomDetails from './pages/RoomDetails'
import LoginSignup from './pages/LoginSignup'
import Profile from './pages/Profile'
import MyNestsCustomer from './pages/MyNestsCustomer'
import MyNestsHost from './pages/MyNestsHost'
import Booking from './pages/Booking'
import About from './pages/About'
import Terms from './pages/Terms'
import { AuthContext } from './context/authContext'

export default function App() {
  const [user, setUser] = useState(null) // { role: 'customer' | 'host', name, email }

  const auth = useMemo(() => ({ user, login: setUser, logout: () => setUser(null) }), [user])

  return (
    <AuthContext.Provider value={auth}>
      <Box minHeight="100dvh" display="flex" flexDirection="column">
        <Header />
        <Box component="main" flexGrow={1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<HotelsList />} />
            <Route path="/hotels/:hotelId" element={<HotelDetails />} />
            <Route path="/rooms/:roomId" element={<RoomDetails />} />
            <Route path="/login" element={<LoginSignup />} />
            <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" replace />} />
            <Route path="/my-nests" element={user ? (user.role === 'host' ? <MyNestsHost /> : <MyNestsCustomer />) : <Navigate to="/login" replace />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/about" element={<About />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </AuthContext.Provider>
  )
} 