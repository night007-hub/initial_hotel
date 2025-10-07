export const hotels = [
  {
    id: 'h1',
    name: 'Seaside Retreat Hotel',
    location: 'Goa, India',
    rating: 4.5,
    reviews: 231,
    price: 4200,
    features: 'Ocean view • Free breakfast • Pool access',
    image: 'https://images.unsplash.com/photo-1501117716987-c8e0bd7b0b8c?q=80&w=1200&auto=format&fit=crop',
    address: '123 Beach Road, Goa 403001',
    description: 'A serene getaway with modern rooms, seaside dining, and world-class amenities.',
    receptionist: '+91 98765 43210',
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Spa', 'Gym', 'Airport Shuttle', 'Restaurant', 'Bar', 'Room Service', 'Laundry', 'Parking'],
    checkInTime: '12:00 PM',
    checkOutTime: '11:00 AM',
    rooms: [
      { id: 'r1', type: 'Deluxe Room', price: 4200, status: 'Available', rating: 4.4, amenities: ['Queen Bed', 'AC', 'TV', 'Mini fridge'] },
      { id: 'r2', type: 'Suite', price: 7800, status: 'Available', rating: 4.7, amenities: ['King Bed', 'Balcony', 'Bathtub', 'Sea View'] },
    ],
    coords: { lat: 15.2993, lng: 74.1240 }
  },
  {
    id: 'h2',
    name: 'Urban Nest Boutique',
    location: 'Bengaluru, India',
    rating: 4.2,
    reviews: 118,
    price: 3200,
    features: 'Central location • Workspaces • Coffee bar',
    image: 'https://images.unsplash.com/photo-1551776235-dde6d4829808?q=80&w=1200&auto=format&fit=crop',
    address: '88 Residency Ave, Bengaluru 560001',
    description: 'Boutique comfort tailored for business travelers and digital nomads.',
    receptionist: '+91 99887 66554',
    amenities: ['High-speed Wi-Fi', 'Meeting Rooms', 'Gym', 'Rooftop Lounge', '24/7 Reception'],
    checkInTime: '1:00 PM',
    checkOutTime: '10:00 AM',
    rooms: [
      { id: 'r3', type: 'Standard Room', price: 3200, status: 'Available', rating: 4.1, amenities: ['Double Bed', 'AC', 'TV'] },
      { id: 'r4', type: 'Executive Suite', price: 6900, status: 'Limited', rating: 4.5, amenities: ['King Bed', 'Workspace', 'Coffee Machine'] },
    ],
    coords: { lat: 12.9716, lng: 77.5946 }
  }
]

export const roomsById = hotels.flatMap(h => h.rooms.map(r => ({
  ...r,
  hotelId: h.id,
  hotelName: h.name,
  hotelLocation: h.location,
  images: [
    'https://images.unsplash.com/photo-1551776235-dde6d4829808?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1521783988139-893ce3a01244?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1600&auto=format&fit=crop'
  ],
  description: 'Spacious, well-lit room with modern furnishings and essential amenities for a comfortable stay.',
  services: ['Daily housekeeping', 'In-room dining', 'Laundry service']
}))).reduce((acc, r) => { acc[r.id] = r; return acc }, {}) 