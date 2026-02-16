import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaUsers, FaBed, FaRuler } from 'react-icons/fa';
import './RoomsPageStyle.css';

const RoomsPage = () => {
    const navigate = useNavigate();
    
    // بيانات الغرف التجريبية
    const roomsData = [
        {
            id: 1,
            name: 'Deluxe King Suite',
            description: 'Elegant suite with panoramic city views, featuring a king-sized bed and luxurious marble bathroom.',
            price: 450,
            capacity: 2,
            size: '45 m²',
            beds: '1 King Bed',
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            rating: 4.9,
            reviews: 128,
            available: true
        },
        {
            id: 2,
            name: 'Executive Twin Room',
            description: 'Perfect for colleagues or friends, featuring two double beds and a dedicated workspace.',
            price: 380,
            capacity: 2,
            size: '38 m²',
            beds: '2 Double Beds',
            image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            rating: 4.7,
            reviews: 95,
            available: true
        },
        {
            id: 3,
            name: 'Presidential Penthouse',
            description: 'Ultimate luxury on the top floor with private terrace, Jacuzzi, and breathtaking skyline views.',
            price: 1200,
            capacity: 4,
            size: '120 m²',
            beds: '1 King + 2 Single',
            image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            rating: 5.0,
            reviews: 56,
            available: true
        },
        {
            id: 4,
            name: 'Family Connecting Suite',
            description: 'Two interconnected rooms providing space and privacy for the whole family.',
            price: 650,
            capacity: 5,
            size: '75 m²',
            beds: '1 King + 2 Twin',
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            rating: 4.8,
            reviews: 74,
            available: false
        },
        {
            id: 5,
            name: 'Ocean View Suite',
            description: 'Wake up to stunning ocean views from your private balcony. Features modern coastal decor.',
            price: 550,
            capacity: 2,
            size: '52 m²',
            beds: '1 King Bed',
            image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            rating: 4.9,
            reviews: 112,
            available: true
        },
        {
            id: 6,
            name: 'Accessible Room',
            description: 'Thoughtfully designed room with wheelchair accessibility and roll-in shower.',
            price: 320,
            capacity: 2,
            size: '40 m²',
            beds: '2 Twin Beds',
            image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            rating: 4.6,
            reviews: 43,
            available: true
        }
    ];

    const handleViewDetails = (roomId) => {
        navigate(`/room/${roomId}`);
    };

    return (
        <section className="rooms-page">
            <div className="container">
                {/* الهيدر */}
                <div className="rooms-header">
                    <span className="rooms-subtitle">Luxury Accommodations</span>
                    <h1 className="rooms-title">
                        Our <span className="gold-text">Rooms & Suites</span>
                    </h1>
                    <p className="rooms-description">
                        Experience unparalleled comfort and elegance in our carefully curated selection of rooms and suites, 
                        each designed to provide the perfect sanctuary for your stay.
                    </p>
                </div>

                {/* عرض عدد الغرف */}
                <div className="rooms-count">
                    <span>{roomsData.length} rooms available</span>
                </div>

                {/* Grid الكروت */}
                <div className="rooms-grid">
                    {roomsData.map((room) => (
                        <div key={room.id} className="room-card">
                            <div className="room-image-wrapper">
                                <img 
                                    src={room.image} 
                                    alt={room.name}
                                    className="room-image"
                                />
                                {!room.available && (
                                    <span className="room-badge unavailable">Booked</span>
                                )}
                                {room.available && room.rating >= 4.9 && (
                                    <span className="room-badge featured">Featured</span>
                                )}
                            </div>
                            
                            <div className="room-content">
                                <div className="room-header">
                                    <h3 className="room-name">{room.name}</h3>
                                    <div className="room-rating">
                                        <FaStar className="rating-star" />
                                        <span>{room.rating}</span>
                                        <span className="rating-count">({room.reviews})</span>
                                    </div>
                                </div>
                                
                                <p className="room-description">
                                    {room.description}
                                </p>
                                
                                <div className="room-specs">
                                    <div className="spec-item">
                                        <FaUsers className="spec-icon" />
                                        <span>Up to {room.capacity} guests</span>
                                    </div>
                                    <div className="spec-divider"></div>
                                    <div className="spec-item">
                                        <FaBed className="spec-icon" />
                                        <span>{room.beds}</span>
                                    </div>
                                    <div className="spec-divider"></div>
                                    <div className="spec-item">
                                        <FaRuler className="spec-icon" />
                                        <span>{room.size}</span>
                                    </div>
                                </div>
                                
                                <div className="room-footer">
                                    <div className="room-price">
                                        <span className="price-currency">$</span>
                                        <span className="price-amount">{room.price}</span>
                                        <span className="price-period">/night</span>
                                    </div>
                                    
                                    <button 
                                        className={`view-details-btn ${!room.available ? 'disabled' : ''}`}
                                        onClick={() => handleViewDetails(room.id)}
                                        disabled={!room.available}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RoomsPage;