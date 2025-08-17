# Hotel Management System

A full-stack hotel management application built with **Node.js + Express** backend, **MongoDB** database, and **HTML/CSS/JavaScript** frontend.

## 🚀 Features

### Customer Features
- **Room Browsing**: View all available rooms with detailed information
- **Room Search & Filter**: Search by type, price range, and availability
- **Booking System**: Book rooms with customer details and dates
- **Form Validation**: Real-time validation for email, phone, and dates
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Admin Features
- **Room Management**: Add, edit, and delete rooms
- **Booking Management**: View all bookings with customer details
- **Status Updates**: Update room and booking statuses
- **Real-time Updates**: Automatic data synchronization

### Technical Features
- **RESTful API**: Clean and organized backend endpoints
- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **Modern UI**: Bootstrap 5 with custom CSS animations
- **Form Validation**: Client-side and server-side validation
- **Error Handling**: Comprehensive error handling and user feedback

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5
- **Icons**: Font Awesome
- **Notifications**: SweetAlert2
- **Development**: Nodemon for auto-restart

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn** package manager

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd hotel-management-system
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
# MongoDB Connection String
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/hotel_management

# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel_management

# Server Port
PORT=3000

# Environment
NODE_ENV=development
```

### 4. Start MongoDB
**Local MongoDB:**
```bash
# Start MongoDB service
mongod

# Or if using MongoDB as a service
sudo systemctl start mongod
```

**MongoDB Atlas:**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a new cluster
- Get your connection string and update the `.env` file

### 5. Run the Application
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The application will be available at: `http://localhost:3000`

## 📁 Project Structure

```
hotel-management-system/
├── models/                 # MongoDB Models
│   ├── Room.js           # Room schema and model
│   └── Booking.js        # Booking schema and model
├── public/               # Frontend files
│   ├── index.html        # Main HTML file
│   ├── styles.css        # Custom CSS styles
│   └── script.js         # Frontend JavaScript
├── server.js             # Express server and routes
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🗄️ Database Schema

### Room Model
- `roomNumber`: Unique room identifier
- `type`: Room type (Single, Double, Suite, Deluxe)
- `price`: Price per night
- `status`: Availability status (available, occupied, maintenance)
- `amenities`: Array of room amenities
- `capacity`: Maximum number of guests
- `description`: Room description
- `imageUrl`: Room image URL (optional)

### Booking Model
- `customerName`: Customer's full name
- `customerEmail`: Customer's email address
- `customerPhone`: Customer's phone number
- `roomId`: Reference to the booked room
- `checkInDate`: Check-in date
- `checkOutDate`: Check-out date
- `numberOfGuests`: Number of guests
- `totalAmount`: Total booking amount
- `status`: Booking status (confirmed, checked-in, checked-out, cancelled)
- `specialRequests`: Special requests from customer
- `paymentStatus`: Payment status (pending, paid, refunded)

## 🔌 API Endpoints

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/available` - Get available rooms only
- `GET /api/rooms/search` - Search rooms with filters
- `POST /api/rooms` - Add new room (Admin)
- `PUT /api/rooms/:id` - Update room (Admin)
- `DELETE /api/rooms/:id` - Delete room (Admin)

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

## 🎯 Usage Guide

### For Customers
1. **Browse Rooms**: Visit the rooms section to see all available accommodations
2. **Search & Filter**: Use the search filters to find rooms by type, price, or availability
3. **Book a Room**: Click "Book This Room" on any available room
4. **Fill Details**: Complete the booking form with your information
5. **Confirm Booking**: Submit the form to confirm your reservation

### For Administrators
1. **Access Admin Panel**: Navigate to the Admin section
2. **Manage Rooms**: Use the "Manage Rooms" tab to add, edit, or delete rooms
3. **View Bookings**: Use the "View Bookings" tab to see all reservations
4. **Update Status**: Change room availability and booking statuses as needed

## 🔧 Customization

### Adding New Room Types
1. Update the `type` enum in `models/Room.js`
2. Add corresponding options in the HTML forms
3. Update the frontend filtering logic

### Modifying Amenities
1. Update the amenities array in the room forms
2. Modify the display logic in `script.js`
3. Update the CSS styling for amenity tags

### Changing UI Colors
1. Modify the CSS variables in `styles.css`
2. Update the gradient backgrounds and button colors
3. Customize the status badge colors

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify network access for Atlas connections

**Port Already in Use**
- Change the PORT in `.env` file
- Kill the process using the current port
- Use `npm run dev` for development

**Module Not Found Errors**
- Run `npm install` to install dependencies
- Check Node.js version compatibility
- Clear npm cache: `npm cache clean --force`

### Debug Mode
Enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=app:*
```

## 🚀 Deployment

### Local Production
```bash
npm start
```

### Cloud Deployment
1. **Heroku**: Connect your GitHub repository and deploy
2. **Vercel**: Import and deploy with automatic builds
3. **AWS/DigitalOcean**: Use PM2 or similar process manager

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=your_production_mongodb_uri
PORT=process.env.PORT
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Room image uploads
- [ ] Advanced reporting and analytics
- [ ] Mobile app development
- [ ] Multi-language support
- [ ] Integration with external booking systems

---

**Happy Coding! 🎉**
