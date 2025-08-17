// Global variables
let rooms = [];
let bookings = [];
let selectedRoom = null;

// API Base URL - Use relative URL to avoid CORS issues
const API_BASE_URL = '/api';

// DOM Elements
const roomsGrid = document.getElementById('roomsGrid');
const adminRoomsList = document.getElementById('adminRoomsList');
const adminBookingsList = document.getElementById('adminBookingsList');
const selectedRoomSelect = document.getElementById('selectedRoom');
const bookingForm = document.getElementById('bookingForm');
const addRoomForm = document.getElementById('addRoomForm');
const editRoomForm = document.getElementById('editRoomForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadRooms();
    loadBookings();
    setupEventListeners();
    setMinDates();
});

// Event Listeners Setup
function setupEventListeners() {
    // Search and filter
    document.getElementById('searchBtn').addEventListener('click', searchRooms);
    
    // Booking form
    bookingForm.addEventListener('submit', handleBookingSubmit);
    
    // Room selection change
    selectedRoomSelect.addEventListener('change', handleRoomSelection);
    
    // Date changes
    document.getElementById('checkInDate').addEventListener('change', calculateTotalAmount);
    document.getElementById('checkOutDate').addEventListener('change', calculateTotalAmount);
    document.getElementById('numberOfGuests').addEventListener('change', calculateTotalAmount);
    
    // Admin forms
    document.getElementById('saveRoomBtn').addEventListener('click', handleAddRoom);
    document.getElementById('updateRoomBtn').addEventListener('click', handleUpdateRoom);
    
    // Form validation
    setupFormValidation();
}

// Set minimum dates for check-in and check-out
function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkInDate').min = today;
    document.getElementById('checkOutDate').min = today;
}

// Load all rooms
async function loadRooms() {
    try {
        showLoading(roomsGrid);
        const response = await fetch(`${API_BASE_URL}/rooms`);
        if (!response.ok) throw new Error('Failed to fetch rooms');
        
        rooms = await response.json();
        displayRooms(rooms);
        populateRoomSelect(rooms.filter(room => room.status === 'available'));
    } catch (error) {
        showError('Error loading rooms: ' + error.message);
    }
}

// Load all bookings
async function loadBookings() {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings`);
        if (!response.ok) throw new Error('Failed to fetch bookings');
        
        bookings = await response.json();
        displayAdminBookings(bookings);
    } catch (error) {
        console.error('Error loading bookings:', error);
    }
}

// Display rooms in the main grid
function displayRooms(roomsToShow) {
    if (!roomsToShow || roomsToShow.length === 0) {
        roomsGrid.innerHTML = '<div class="col-12 text-center"><p class="text-muted">No rooms found.</p></div>';
        return;
    }

    roomsGrid.innerHTML = roomsToShow.map(room => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card room-card h-100">
                <div class="position-relative">
                    <img src="${room.imageUrl || 'https://via.placeholder.com/300x200?text=Room+${room.roomNumber}'}" 
                         class="card-img-top" alt="Room ${room.roomNumber}">
                    <span class="room-status status-${room.status}">${room.status}</span>
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${room.type} Room ${room.roomNumber}</h5>
                    <p class="card-text">${room.description}</p>
                    <div class="room-amenities">
                        ${room.amenities && room.amenities.length > 0 ? 
                            room.amenities.map(amenity => `<span class="amenity-tag">${amenity.trim()}</span>`).join('') : 
                            '<span class="amenity-tag">Basic Amenities</span>'
                        }
                    </div>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="room-price">$${room.price}/night</span>
                            <small class="text-muted">Capacity: ${room.capacity}</small>
                        </div>
                        ${room.status === 'available' ? 
                            `<button class="btn btn-primary w-100" onclick="selectRoomForBooking('${room._id}')">
                                Book This Room
                            </button>` : 
                            `<button class="btn btn-secondary w-100" disabled>Not Available</button>`
                        }
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Display rooms in admin panel
function displayAdminRooms() {
    if (!rooms || rooms.length === 0) {
        adminRoomsList.innerHTML = '<p class="text-muted">No rooms found.</p>';
        return;
    }

    const tableHTML = `
        <table class="table admin-table">
            <thead>
                <tr>
                    <th>Room #</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Capacity</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${rooms.map(room => `
                    <tr>
                        <td>${room.roomNumber}</td>
                        <td>${room.type}</td>
                        <td>$${room.price}</td>
                        <td><span class="badge bg-${getStatusColor(room.status)}">${room.status}</span></td>
                        <td>${room.capacity}</td>
                        <td class="action-buttons">
                            <button class="btn btn-sm btn-primary" onclick="editRoom('${room._id}')">
                                <i class="fas fa-edit"></i> Edit
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteRoom('${room._id}')">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    adminRoomsList.innerHTML = tableHTML;
}

// Display bookings in admin panel
function displayAdminBookings(bookingsToShow) {
    if (!bookingsToShow || bookingsToShow.length === 0) {
        adminBookingsList.innerHTML = '<p class="text-muted">No bookings found.</p>';
        return;
    }

    const tableHTML = `
        <table class="table admin-table">
            <thead>
                <tr>
                    <th>Customer</th>
                    <th>Room</th>
                    <th>Check-in</th>
                    <th>Check-out</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${bookingsToShow.map(booking => `
                    <tr>
                        <td>
                            <strong>${booking.customerName}</strong><br>
                            <small>${booking.customerEmail}</small><br>
                            <small>${booking.customerPhone}</small>
                        </td>
                        <td>${booking.roomId ? booking.roomId.roomNumber : 'N/A'}</td>
                        <td>${formatDate(booking.checkInDate)}</td>
                        <td>${formatDate(booking.checkOutDate)}</td>
                        <td>$${booking.totalAmount}</td>
                        <td><span class="badge bg-${getBookingStatusColor(booking.status)}">${booking.status}</span></td>
                        <td class="action-buttons">
                            <button class="btn btn-sm btn-info" onclick="viewBookingDetails('${booking._id}')">
                                <i class="fas fa-eye"></i> View
                            </button>
                            <button class="btn btn-sm btn-warning" onclick="updateBookingStatus('${booking._id}')">
                                <i class="fas fa-edit"></i> Status
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteBooking('${booking._id}')">
                                <i class="btn btn-sm btn-danger" onclick="deleteBooking('${booking._id}')">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    adminBookingsList.innerHTML = tableHTML;
}

// Search and filter rooms
async function searchRooms() {
    const type = document.getElementById('typeFilter').value;
    const minPrice = document.getElementById('minPrice').value;
    const maxPrice = document.getElementById('maxPrice').value;
    
    let queryParams = [];
    if (type) queryParams.push(`type=${type}`);
    if (minPrice) queryParams.push(`minPrice=${minPrice}`);
    if (maxPrice) queryParams.push(`maxPrice=${maxPrice}`);
    
    try {
        showLoading(roomsGrid);
        const response = await fetch(`${API_BASE_URL}/rooms/search?${queryParams.join('&')}`);
        if (!response.ok) throw new Error('Failed to search rooms');
        
        const filteredRooms = await response.json();
        displayRooms(filteredRooms);
    } catch (error) {
        showError('Error searching rooms: ' + error.message);
    }
}

// Populate room select dropdown
function populateRoomSelect(availableRooms) {
    selectedRoomSelect.innerHTML = '<option value="">Choose a room...</option>';
    availableRooms.forEach(room => {
        const option = document.createElement('option');
        option.value = room._id;
        option.textContent = `${room.type} Room ${room.roomNumber} - $${room.price}/night`;
        selectedRoomSelect.appendChild(option);
    });
}

// Handle room selection for booking
function selectRoomForBooking(roomId) {
    const room = rooms.find(r => r._id === roomId);
    if (room) {
        selectedRoom = room;
        selectedRoomSelect.value = roomId;
        document.getElementById('booking-section').scrollIntoView({ behavior: 'smooth' });
        calculateTotalAmount();
    }
}

// Handle room selection change
function handleRoomSelection() {
    const roomId = selectedRoomSelect.value;
    if (roomId) {
        selectedRoom = rooms.find(r => r._id === roomId);
        calculateTotalAmount();
    } else {
        selectedRoom = null;
        document.getElementById('totalAmount').value = '';
    }
}

// Calculate total amount for booking
function calculateTotalAmount() {
    if (!selectedRoom) return;
    
    const checkIn = new Date(document.getElementById('checkInDate').value);
    const checkOut = new Date(document.getElementById('checkOutDate').value);
    const guests = parseInt(document.getElementById('numberOfGuests').value) || 0;
    
    if (checkIn && checkOut && checkOut > checkIn) {
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        const total = nights * selectedRoom.price;
        document.getElementById('totalAmount').value = `$${total}`;
    }
}

// Handle booking form submission
async function handleBookingSubmit(e) {
    e.preventDefault();
    
    if (!selectedRoom) {
        showError('Please select a room first.');
        return;
    }
    
    const formData = {
        customerName: document.getElementById('customerName').value,
        customerEmail: document.getElementById('customerEmail').value,
        customerPhone: document.getElementById('customerPhone').value,
        roomId: selectedRoom._id,
        checkInDate: document.getElementById('checkInDate').value,
        checkOutDate: document.getElementById('checkOutDate').value,
        numberOfGuests: parseInt(document.getElementById('numberOfGuests').value),
        totalAmount: parseFloat(document.getElementById('totalAmount').value.replace('$', '')),
        specialRequests: document.getElementById('specialRequests').value
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) throw new Error('Failed to create booking');
        
        const newBooking = await response.json();
        showSuccess('Booking created successfully!');
        bookingForm.reset();
        selectedRoom = null;
        selectedRoomSelect.value = '';
        document.getElementById('totalAmount').value = '';
        
        // Reload data
        loadRooms();
        loadBookings();
        
    } catch (error) {
        showError('Error creating booking: ' + error.message);
    }
}

// Handle adding new room
async function handleAddRoom() {
    const formData = {
        roomNumber: document.getElementById('roomNumber').value,
        type: document.getElementById('roomType').value,
        price: parseFloat(document.getElementById('roomPrice').value),
        capacity: parseInt(document.getElementById('roomCapacity').value),
        description: document.getElementById('roomDescription').value,
        amenities: document.getElementById('roomAmenities').value.split(',').map(a => a.trim()).filter(a => a)
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/rooms`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) throw new Error('Failed to add room');
        
        showSuccess('Room added successfully!');
        bootstrap.Modal.getInstance(document.getElementById('addRoomModal')).hide();
        addRoomForm.reset();
        loadRooms();
        displayAdminRooms();
        
    } catch (error) {
        showError('Error adding room: ' + error.message);
    }
}

// Handle updating room
async function handleUpdateRoom() {
    const roomId = document.getElementById('editRoomId').value;
    const formData = {
        roomNumber: document.getElementById('editRoomNumber').value,
        type: document.getElementById('editRoomType').value,
        price: parseFloat(document.getElementById('editRoomPrice').value),
        status: document.getElementById('editRoomStatus').value,
        capacity: parseInt(document.getElementById('editRoomCapacity').value),
        description: document.getElementById('editRoomDescription').value,
        amenities: document.getElementById('editRoomAmenities').value.split(',').map(a => a.trim()).filter(a => a)
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/rooms/${roomId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) throw new Error('Failed to update room');
        
        showSuccess('Room updated successfully!');
        bootstrap.Modal.getInstance(document.getElementById('editRoomModal')).hide();
        loadRooms();
        displayAdminRooms();
        
    } catch (error) {
        showError('Error updating room: ' + error.message);
    }
}

// Edit room
function editRoom(roomId) {
    const room = rooms.find(r => r._id === roomId);
    if (room) {
        document.getElementById('editRoomId').value = room._id;
        document.getElementById('editRoomNumber').value = room.roomNumber;
        document.getElementById('editRoomType').value = room.type;
        document.getElementById('editRoomPrice').value = room.price;
        document.getElementById('editRoomStatus').value = room.status;
        document.getElementById('editRoomCapacity').value = room.capacity;
        document.getElementById('editRoomDescription').value = room.description;
        document.getElementById('editRoomAmenities').value = room.amenities ? room.amenities.join(', ') : '';
        
        new bootstrap.Modal(document.getElementById('editRoomModal')).show();
    }
}

// Delete room
async function deleteRoom(roomId) {
    if (confirm('Are you sure you want to delete this room?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/rooms/${roomId}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) throw new Error('Failed to delete room');
            
            showSuccess('Room deleted successfully!');
            loadRooms();
            displayAdminRooms();
            
        } catch (error) {
            showError('Error deleting room: ' + error.message);
        }
    }
}

// Delete booking
async function deleteBooking(bookingId) {
    if (confirm('Are you sure you want to delete this booking?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) throw new Error('Failed to delete booking');
            
            showSuccess('Booking deleted successfully!');
            loadRooms();
            loadBookings();
            
        } catch (error) {
            showError('Error deleting booking: ' + error.message);
        }
    }
}

// View booking details
function viewBookingDetails(bookingId) {
    const booking = bookings.find(b => b._id === bookingId);
    if (booking) {
        const details = `
            <strong>Customer Details:</strong><br>
            Name: ${booking.customerName}<br>
            Email: ${booking.customerEmail}<br>
            Phone: ${booking.customerPhone}<br><br>
            <strong>Booking Details:</strong><br>
            Room: ${booking.roomId ? booking.roomId.roomNumber : 'N/A'}<br>
            Check-in: ${formatDate(booking.checkInDate)}<br>
            Check-out: ${formatDate(booking.checkOutDate)}<br>
            Guests: ${booking.numberOfGuests}<br>
            Total: $${booking.totalAmount}<br>
            Status: ${booking.status}<br>
            Payment: ${booking.paymentStatus}<br>
            ${booking.specialRequests ? `<br><strong>Special Requests:</strong><br>${booking.specialRequests}` : ''}
        `;
        
        Swal.fire({
            title: 'Booking Details',
            html: details,
            icon: 'info',
            confirmButtonText: 'Close'
        });
    }
}

// Update booking status
async function updateBookingStatus(bookingId) {
    const booking = bookings.find(b => b._id === bookingId);
    if (booking) {
        const { value: status } = await Swal.fire({
            title: 'Update Booking Status',
            input: 'select',
            inputOptions: {
                'confirmed': 'Confirmed',
                'checked-in': 'Checked In',
                'checked-out': 'Checked Out',
                'cancelled': 'Cancelled'
            },
            inputValue: booking.status,
            showCancelButton: true,
            confirmButtonText: 'Update'
        });
        
        if (status) {
            try {
                const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ status })
                });
                
                if (!response.ok) throw new Error('Failed to update booking status');
                
                showSuccess('Booking status updated successfully!');
                loadBookings();
                
            } catch (error) {
                showError('Error updating booking status: ' + error.message);
            }
        }
    }
}

// Form validation setup
function setupFormValidation() {
    // Email validation
    document.getElementById('customerEmail').addEventListener('blur', function() {
        const email = this.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            this.setCustomValidity('Please enter a valid email address');
        } else {
            this.setCustomValidity('');
        }
    });
    
    // Phone validation
    document.getElementById('customerPhone').addEventListener('blur', function() {
        const phone = this.value;
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (phone && !phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
            this.setCustomValidity('Please enter a valid phone number');
        } else {
            this.setCustomValidity('');
        }
    });
}

// Utility functions
function getStatusColor(status) {
    switch (status) {
        case 'available': return 'success';
        case 'occupied': return 'danger';
        case 'maintenance': return 'warning';
        default: return 'secondary';
    }
}

function getBookingStatusColor(status) {
    switch (status) {
        case 'confirmed': return 'primary';
        case 'checked-in': return 'success';
        case 'checked-out': return 'info';
        case 'cancelled': return 'danger';
        default: return 'secondary';
    }
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
}

function showLoading(container) {
    container.innerHTML = '<div class="col-12 text-center"><div class="loading-spinner"></div><p class="mt-2">Loading...</p></div>';
}

function showSuccess(message) {
    Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: message,
        timer: 3000,
        showConfirmButton: false
    });
}

function showError(message) {
    Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: message
    });
}

// Tab change handler for admin panel
document.addEventListener('DOMContentLoaded', function() {
    const roomsTab = document.getElementById('rooms-tab');
    if (roomsTab) {
        roomsTab.addEventListener('click', function() {
            setTimeout(displayAdminRooms, 100);
        });
    }
});
