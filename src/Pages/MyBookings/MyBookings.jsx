import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaBed,
    FaCheck, FaTimes, FaClock, FaEye, FaPrint,
    FaDownload, FaSearch
} from 'react-icons/fa';
import './MyBookingsStyle.css';

const MyBookings = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const bookings = [
        {
            id: 'BK2345',
            roomName: 'Deluxe King Suite',
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            checkIn: '2024-12-15',
            checkOut: '2024-12-18',
            guests: 2,
            price: 1350,
            status: 'confirmed',
            location: '5th Avenue, City'
        },
        {
            id: 'BK6789',
            roomName: 'Ocean View Suite',
            image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            checkIn: '2024-12-20',
            checkOut: '2024-12-25',
            guests: 2,
            price: 2750,
            status: 'pending',
            location: 'Ocean Front, City'
        },
        {
            id: 'BK1234',
            roomName: 'Executive Twin Room',
            image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            checkIn: '2024-11-10',
            checkOut: '2024-11-12',
            guests: 2,
            price: 760,
            status: 'completed',
            location: '5th Avenue, City'
        },
        {
            id: 'BK5678',
            roomName: 'Presidential Penthouse',
            image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            checkIn: '2025-01-05',
            checkOut: '2025-01-08',
            guests: 4,
            price: 3600,
            status: 'confirmed',
            location: 'Top Floor, City'
        },
        {
            id: 'BK9012',
            roomName: 'Family Connecting Suite',
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            checkIn: '2024-10-05',
            checkOut: '2024-10-10',
            guests: 5,
            price: 3250,
            status: 'cancelled',
            location: '5th Avenue, City'
        }
    ];

    // تصفية الحجوزات حسب الحالة والبحث
    const filteredBookings = bookings.filter(booking => {
        if (filter !== 'all' && booking.status !== filter) return false;
        if (searchTerm) {
            return booking.roomName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.id.toLowerCase().includes(searchTerm.toLowerCase());
        }
        return true;
    });

    const getStatusBadge = (status) => {
        switch(status) {
            case 'confirmed':
                return <span className="status-badge confirmed"><FaCheck /> Confirmed</span>;
            case 'pending':
                return <span className="status-badge pending"><FaClock /> Pending</span>;
            case 'completed':
                return <span className="status-badge completed"><FaCheck /> Completed</span>;
            case 'cancelled':
                return <span className="status-badge cancelled"><FaTimes /> Cancelled</span>;
            default:
                return null;
        }
    };

    return (
        <section className="my-bookings-page">
            <div className="container">
                {/* Header */}
                <div className="bookings-header">
                    <h1 className="bookings-title">
                        My <span className="gold-text">Bookings</span>
                    </h1>
                    <p className="bookings-subtitle">
                        View and manage all your hotel reservations
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="bookings-toolbar">
                    <div className="search-box">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by booking ID or room name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    <div className="filter-tabs">
                        <button 
                            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            All
                        </button>
                        <button 
                            className={`filter-tab ${filter === 'confirmed' ? 'active' : ''}`}
                            onClick={() => setFilter('confirmed')}
                        >
                            Confirmed
                        </button>
                        <button 
                            className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
                            onClick={() => setFilter('pending')}
                        >
                            Pending
                        </button>
                        <button 
                            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
                            onClick={() => setFilter('completed')}
                        >
                            Completed
                        </button>
                        <button 
                            className={`filter-tab ${filter === 'cancelled' ? 'active' : ''}`}
                            onClick={() => setFilter('cancelled')}
                        >
                            Cancelled
                        </button>
                    </div>
                </div>

                {/* Bookings Grid */}
                <div className="bookings-grid">
                    {filteredBookings.length > 0 ? (
                        filteredBookings.map((booking) => (
                            <div key={booking.id} className="booking-card">
                                <div className="booking-image-wrapper">
                                    <img 
                                        src={booking.image} 
                                        alt={booking.roomName}
                                        className="booking-image"
                                    />
                                    {getStatusBadge(booking.status)}
                                </div>

                                <div className="booking-content">
                                    <div className="booking-header">
                                        <h3 className="booking-room-name">{booking.roomName}</h3>
                                        <span className="booking-id">#{booking.id}</span>
                                    </div>

                                    <div className="booking-location">
                                        <FaMapMarkerAlt />
                                        <span>{booking.location}</span>
                                    </div>

                                    <div className="booking-dates">
                                        <div className="date-item">
                                            <FaCalendarAlt />
                                            <div>
                                                <span className="date-label">Check-in</span>
                                                <span className="date-value">{booking.checkIn}</span>
                                            </div>
                                        </div>
                                        <div className="date-divider"></div>
                                        <div className="date-item">
                                            <FaCalendarAlt />
                                            <div>
                                                <span className="date-label">Check-out</span>
                                                <span className="date-value">{booking.checkOut}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="booking-details">
                                        <div className="detail-item">
                                            <FaUsers />
                                            <span>{booking.guests} Guests</span>
                                        </div>
                                        <div className="detail-item">
                                            <FaBed />
                                            <span>1 Room</span>
                                        </div>
                                    </div>

                                    <div className="booking-footer">
                                        <div className="booking-price">
                                            <span className="price-label">Total</span>
                                            <span className="price-amount">${booking.price}</span>
                                        </div>

                                        <div className="booking-actions">
                                            <button 
                                                className="action-btn view">
                                                <FaEye /> View
                                            </button>
                                            <button className="action-btn print">
                                                <FaPrint />
                                            </button>
                                            <button className="action-btn download">
                                                <FaDownload />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-bookings">
                            <div className="no-bookings-icon">📅</div>
                            <h3>No bookings found</h3>
                            <p>You don't have any {filter !== 'all' ? filter : ''} bookings at the moment.</p>
                            <button 
                                className="browse-rooms-btn"
                                onClick={() => navigate('/rooms')}
                            >
                                Browse Rooms
                            </button>
                        </div>
                    )}
                </div>

                {/* Booking Tips */}
                <div className="booking-tips">
                    <h3>Need help with your booking?</h3>
                    <p>Contact our 24/7 concierge team at +1 (234) 567-8900 or email reservations@affinityhotel.com</p>
                </div>
            </div>
        </section>
    );
};

export default MyBookings;