const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Room = require('./models/Room');
const Booking = require('./models/Booking');

// Sample room data
const sampleRooms = [
    {
        roomNumber: "101",
        type: "Single",
        price: 80,
        status: "available",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom"],
        capacity: 1,
        description: "Cozy single room perfect for solo travelers. Features modern amenities and comfortable bedding.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
        roomNumber: "102",
        type: "Single",
        price: 85,
        status: "available",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom", "Mini Fridge"],
        capacity: 1,
        description: "Deluxe single room with additional amenities including a mini fridge for your convenience.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
        roomNumber: "201",
        type: "Double",
        price: 120,
        status: "available",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom", "King Bed", "Balcony"],
        capacity: 2,
        description: "Spacious double room with a king-size bed and private balcony offering city views.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
        roomNumber: "202",
        type: "Double",
        price: 130,
        status: "occupied",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom", "Queen Bed", "City View"],
        capacity: 2,
        description: "Premium double room with queen bed and stunning city skyline views.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
        roomNumber: "301",
        type: "Suite",
        price: 200,
        status: "available",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom", "King Bed", "Living Room", "Kitchenette", "Balcony"],
        capacity: 3,
        description: "Luxurious suite featuring a separate living area, kitchenette, and private balcony with panoramic views.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
        roomNumber: "302",
        type: "Suite",
        price: 220,
        status: "maintenance",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom", "King Bed", "Living Room", "Kitchenette", "Balcony", "Jacuzzi"],
        capacity: 3,
        description: "Premium suite with additional luxury amenities including a private jacuzzi.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
        roomNumber: "401",
        type: "Deluxe",
        price: 180,
        status: "available",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom", "King Bed", "Balcony", "Mountain View", "Mini Bar"],
        capacity: 2,
        description: "Deluxe room with mountain views, king bed, and mini bar for ultimate comfort.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
        roomNumber: "402",
        type: "Deluxe",
        price: 190,
        status: "available",
        amenities: ["WiFi", "TV", "AC", "Private Bathroom", "King Bed", "Balcony", "Ocean View", "Mini Bar", "Room Service"],
        capacity: 2,
        description: "Ocean-view deluxe room with premium amenities and 24/7 room service.",
        imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    }
];

// Sample booking data
const sampleBookings = [
    {
        customerName: "John Smith",
        customerEmail: "john.smith@email.com",
        customerPhone: "+1234567890",
        roomId: null, // Will be set after rooms are created
        checkInDate: new Date("2024-01-15"),
        checkOutDate: new Date("2024-01-17"),
        numberOfGuests: 2,
        totalAmount: 260,
        status: "confirmed",
        specialRequests: "Early check-in if possible",
        paymentStatus: "paid"
    },
    {
        customerName: "Sarah Johnson",
        customerEmail: "sarah.j@email.com",
        customerPhone: "+1987654321",
        roomId: null, // Will be set after rooms are created
        checkInDate: new Date("2024-01-20"),
        checkOutDate: new Date("2024-01-22"),
        numberOfGuests: 1,
        totalAmount: 160,
        status: "confirmed",
        specialRequests: "",
        paymentStatus: "pending"
    },
    {
        customerName: "Michael Brown",
        customerEmail: "michael.brown@email.com",
        customerPhone: "+1555123456",
        roomId: null, // Will be set after rooms are created
        checkInDate: new Date("2024-01-10"),
        checkOutDate: new Date("2024-01-12"),
        numberOfGuests: 3,
        totalAmount: 400,
        status: "checked-out",
        specialRequests: "Extra towels and pillows",
        paymentStatus: "paid"
    }
];

// Connect to MongoDB
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_management', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Connected to MongoDB successfully!');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
}

// Clear existing data
async function clearData() {
    try {
        await Room.deleteMany({});
        await Booking.deleteMany({});
        console.log('Existing data cleared successfully!');
    } catch (error) {
        console.error('Error clearing data:', error);
    }
}

// Seed rooms
async function seedRooms() {
    try {
        const createdRooms = await Room.insertMany(sampleRooms);
        console.log(`${createdRooms.length} rooms created successfully!`);
        return createdRooms;
    } catch (error) {
        console.error('Error seeding rooms:', error);
        return [];
    }
}

// Seed bookings
async function seedBookings(rooms) {
    try {
        // Update booking roomId references
        const updatedBookings = sampleBookings.map((booking, index) => ({
            ...booking,
            roomId: rooms[index % rooms.length]._id
        }));

        const createdBookings = await Booking.insertMany(updatedBookings);
        console.log(`${createdBookings.length} bookings created successfully!`);
        
        // Update room status for occupied rooms
        for (const booking of createdBookings) {
            if (booking.status === 'checked-out') {
                await Room.findByIdAndUpdate(booking.roomId, { status: 'available' });
            }
        }
        
        return createdBookings;
    } catch (error) {
        console.error('Error seeding bookings:', error);
        return [];
    }
}

// Main seeding function
async function seedDatabase() {
    try {
        console.log('Starting database seeding...');
        
        await connectDB();
        await clearData();
        
        const rooms = await seedRooms();
        if (rooms.length > 0) {
            await seedBookings(rooms);
        }
        
        console.log('Database seeding completed successfully!');
        console.log('\nSample data created:');
        console.log(`- ${rooms.length} rooms`);
        console.log(`- ${sampleBookings.length} bookings`);
        
        // Display created rooms
        console.log('\nCreated Rooms:');
        rooms.forEach(room => {
            console.log(`- Room ${room.roomNumber}: ${room.type} - $${room.price}/night (${room.status})`);
        });
        
    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        mongoose.connection.close();
        console.log('Database connection closed.');
    }
}

// Run the seeder
if (require.main === module) {
    seedDatabase();
}

module.exports = { seedDatabase };
