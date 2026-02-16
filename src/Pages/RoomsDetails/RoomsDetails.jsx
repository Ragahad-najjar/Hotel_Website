import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    FaStar, FaUsers, FaBed, FaRuler, FaWifi, FaSwimmingPool, 
    FaSpa, FaConciergeBell, FaCoffee, FaTv, FaSnowflake, 
    FaBath, FaLock, FaPhone, FaMapMarkerAlt, FaArrowLeft,
    FaCheck, FaWheelchair, FaClock, FaShieldAlt
} from 'react-icons/fa';
import './RoomsDetailsStyle.css';

const RoomsDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(2);
    const roomsData = [
        {
            id: 1,
            name: 'Deluxe King Suite',
            description: 'Experience the epitome of luxury in our Deluxe King Suite. This exquisite retreat features a spacious bedroom with a king-sized bed dressed in premium linens, a separate living area perfect for entertaining, and a marble bathroom with a deep soaking tub and rainfall shower.',
            longDescription: 'The Deluxe King Suite at The Affinity Hotel represents the perfect harmony of classic elegance and contemporary comfort. From the moment you enter, you\'re greeted by sophisticated design elements including custom furniture, curated artwork, and ambient lighting that creates an atmosphere of refined tranquility.',
            price: 450,
            capacity: 2,
            size: '45 m²',
            beds: '1 King Bed',
            rating: 4.9,
            reviews: 128,
            location: '5th Avenue, Prestige District, City',
            images: [
                'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
            ],
            amenities: [
                { name: 'High-Speed WiFi', icon: <FaWifi /> },
                { name: 'Infinity Pool Access', icon: <FaSwimmingPool /> },
                { name: '24/7 Concierge', icon: <FaConciergeBell /> },
                { name: 'Complimentary Breakfast', icon: <FaCoffee /> },
                { name: 'Smart TV', icon: <FaTv /> },
                { name: 'Climate Control', icon: <FaSnowflake /> },
                { name: 'Luxury Bath Amenities', icon: <FaBath /> },
                { name: 'In-Room Safe', icon: <FaLock /> }
            ],
            features: [
                'Panoramic City View',
                'Separate Living Area',
                'Marble Bathroom',
                'Rainfall Shower',
                'Walk-in Closet',
                'Nespresso Machine'
            ],
            policies: [
                'Check-in: 3:00 PM - 12:00 AM',
                'Check-out: 11:00 AM',
                'Minimum age: 21',
                'Free cancellation 24h before'
            ],
            accessibility: [
                'Wheelchair accessible',
                'Grab bars near toilet',
                'Roll-in shower',
                'Lowered light switches'
            ]
        },
        {
            id: 2,
            name: 'Executive Twin Room',
            description: 'Perfect for colleagues or friends, featuring two double beds and a dedicated workspace.',
            longDescription: 'The Executive Twin Room offers the perfect blend of comfort and functionality. Designed with business travelers in mind, this room features a spacious work area, ergonomic chair, and high-speed internet access.',
            price: 380,
            capacity: 2,
            size: '38 m²',
            beds: '2 Double Beds',
            rating: 4.7,
            reviews: 95,
            location: '5th Avenue, Prestige District, City',
            images: [
                'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
            ],
            amenities: [
                { name: 'High-Speed WiFi', icon: <FaWifi /> },
                { name: 'Work Desk', icon: <FaCoffee /> },
                { name: 'Smart TV', icon: <FaTv /> },
                { name: 'Climate Control', icon: <FaSnowflake /> }
            ],
            features: [
                'City View',
                'Work Desk',
                'Coffee Maker',
                'Rain Shower'
            ],
            policies: [
                'Check-in: 3:00 PM - 12:00 AM',
                'Check-out: 11:00 AM',
                'Free cancellation 24h before'
            ],
            accessibility: [
                'Wheelchair accessible',
                'Grab bars near toilet'
            ]
        },
        {
            id: 3,
            name: 'Presidential Penthouse',
            description: 'Ultimate luxury on the top floor with private terrace, Jacuzzi, and breathtaking skyline views.',
            longDescription: 'The Presidential Penthouse is the pinnacle of luxury living. This magnificent suite spans the entire top floor and features a private terrace with panoramic views, a Jacuzzi, and dedicated butler service.',
            price: 1200,
            capacity: 4,
            size: '120 m²',
            beds: '1 King + 2 Single',
            rating: 5.0,
            reviews: 56,
            location: 'Top Floor, Prestige District, City',
            images: [
                'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
            ],
            amenities: [
                { name: 'High-Speed WiFi', icon: <FaWifi /> },
                { name: 'Private Terrace', icon: <FaStar /> },
                { name: 'Jacuzzi', icon: <FaBath /> },
                { name: 'Butler Service', icon: <FaConciergeBell /> }
            ],
            features: [
                'Panoramic Skyline View',
                'Private Terrace',
                'Jacuzzi',
                'Butler Service'
            ],
            policies: [
                'Check-in: 3:00 PM - 12:00 AM',
                'Check-out: 11:00 AM',
                'Minimum age: 25',
                'Free cancellation 48h before'
            ],
            accessibility: [
                'Elevator access',
                'Wheelchair accessible'
            ]
        },
        {
            id: 4,
            name: 'Family Connecting Suite',
            description: 'Two interconnected rooms providing space and privacy for the whole family.',
            longDescription: 'Perfect for families, this connecting suite offers the ideal combination of togetherness and privacy. Two separate rooms connected by a private hallway provide ample space for parents and children.',
            price: 650,
            capacity: 5,
            size: '75 m²',
            beds: '1 King + 2 Twin',
            rating: 4.8,
            reviews: 74,
            location: '5th Avenue, Prestige District, City',
            images: [
                'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
            ],
            amenities: [
                { name: 'High-Speed WiFi', icon: <FaWifi /> },
                { name: 'Kids Amenities', icon: <FaStar /> },
                { name: 'Living Area', icon: <FaCoffee /> },
                { name: 'Smart TV', icon: <FaTv /> }
            ],
            features: [
                'Two Connecting Rooms',
                'Kids Welcome Package',
                'Family Board Games',
                'Child Safety Features'
            ],
            policies: [
                'Check-in: 3:00 PM - 12:00 AM',
                'Check-out: 11:00 AM',
                'Children welcome',
                'Free cancellation 24h before'
            ],
            accessibility: [
                'Wheelchair accessible',
                'Grab bars on request'
            ]
        },
        {
            id: 5,
            name: 'Ocean View Suite',
            description: 'Wake up to stunning ocean views from your private balcony. Features modern coastal decor.',
            longDescription: 'Immerse yourself in coastal luxury with our Ocean View Suite. Floor-to-ceiling windows frame breathtaking seascapes, while the private balcony offers the perfect spot for morning coffee or sunset cocktails.',
            price: 550,
            capacity: 2,
            size: '52 m²',
            beds: '1 King Bed',
            rating: 4.9,
            reviews: 112,
            location: 'Ocean Front, Prestige District, City',
            images: [
                'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
            ],
            amenities: [
                { name: 'High-Speed WiFi', icon: <FaWifi /> },
                { name: 'Ocean View', icon: <FaStar /> },
                { name: 'Private Balcony', icon: <FaBed /> },
                { name: 'Rain Shower', icon: <FaBath /> }
            ],
            features: [
                'Direct Ocean View',
                'Private Balcony',
                'Coastal Decor',
                'Premium Bedding'
            ],
            policies: [
                'Check-in: 3:00 PM - 12:00 AM',
                'Check-out: 11:00 AM',
                'Minimum age: 21',
                'Free cancellation 24h before'
            ],
            accessibility: [
                'Wheelchair accessible',
                'Roll-in shower on request'
            ]
        },
        {
            id: 6,
            name: 'Accessible Room',
            description: 'Thoughtfully designed room with wheelchair accessibility and roll-in shower.',
            longDescription: 'Our Accessible Room is designed with care and attention to ensure a comfortable stay for guests with mobility needs. Features include wider doorways, roll-in shower with grab bars, and lowered fixtures.',
            price: 320,
            capacity: 2,
            size: '40 m²',
            beds: '2 Twin Beds',
            rating: 4.6,
            reviews: 43,
            location: 'Ground Floor, Prestige District, City',
            images: [
                'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
            ],
            amenities: [
                { name: 'High-Speed WiFi', icon: <FaWifi /> },
                { name: 'Wheelchair Accessible', icon: <FaWheelchair /> },
                { name: 'Roll-in Shower', icon: <FaBath /> },
                { name: 'Grab Bars', icon: <FaLock /> }
            ],
            features: [
                'Wider Doorways',
                'Roll-in Shower',
                'Lowered Countertops',
                'Visual Alarms'
            ],
            policies: [
                'Check-in: 3:00 PM - 12:00 AM',
                'Check-out: 11:00 AM',
                'Service animals welcome',
                'Free cancellation 24h before'
            ],
            accessibility: [
                'Fully wheelchair accessible',
                'Roll-in shower',
                'Grab bars throughout',
                'Visual fire alarms'
            ]
        }
    ];

    useEffect(() => {
        setTimeout(() => {
            const foundRoom = roomsData.find(r => r.id === parseInt(id));
            setRoom(foundRoom);
            setLoading(false);
        }, 500);
    }, [id]);

    const handleBack = () => {
        navigate('/rooms');
    };

    const handleBookNow = () => {
        alert(`Booking confirmed for ${room?.name}!`);
    };

    if (loading) {
        return (
            <div className="rd-loading">
                <div className="rd-spinner"></div>
                <p>Loading room details...</p>
            </div>
        );
    }

    if (!room) {
        return (
            <div className="rd-not-found">
                <h2>Room Not Found</h2>
                <p>The room you're looking for doesn't exist.</p>
                <button onClick={handleBack} className="rd-back-btn">
                    <FaArrowLeft /> Back to Rooms
                </button>
            </div>
        );
    }

    return (
        <section className="rd-section">
            <div className="rd-container">
                {/* Gallery */}
                <div className="rd-gallery">
                    <div className="rd-gallery-main">
                        <img 
                            src={room.images[selectedImage]} 
                            alt={room.name}
                        />
                        
                        <div className="rd-slider-dots">
                            {room.images.map((_, index) => (
                                <button
                                    key={index}
                                    className={`rd-dot ${selectedImage === index ? 'active' : ''}`}
                                    onClick={() => setSelectedImage(index)}
                                />
                            ))}
                        </div>
                        
                        <button 
                            className="rd-arrow prev"
                            onClick={() => setSelectedImage(prev => prev === 0 ? room.images.length - 1 : prev - 1)}
                        >
                            ‹
                        </button>
                        <button 
                            className="rd-arrow next"
                            onClick={() => setSelectedImage(prev => prev === room.images.length - 1 ? 0 : prev + 1)}
                        >
                            ›
                        </button>
                    </div>
                </div>

                <div className="rd-layout">
                    {/* Main Content */}
                    <div className="rd-content">
                        {/* Title Section */}
                        <div className="rd-title-section">
                            <div>
                                <h1>{room.name}</h1>
                                <div className="rd-location">
                                    <FaMapMarkerAlt />
                                    <span>{room.location}</span>
                                </div>
                            </div>
                            <div className="rd-rating">
                                <div>
                                    <span className="number">{room.rating}</span>
                                    <span className="outof">/5</span>
                                </div>
                                <div className="rd-stars">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar key={i} />
                                    ))}
                                </div>
                                <span className="rd-reviews">{room.reviews} reviews</span>
                            </div>
                        </div>

                        {/* Quick Specs */}
                        <div className="rd-specs">
                            <div className="rd-spec-item">
                                <FaBed />
                                <div className="rd-spec-info">
                                    <span className="label">Bed</span>
                                    <span className="value">{room.beds}</span>
                                </div>
                            </div>
                            <div className="rd-spec-item">
                                <FaUsers />
                                <div className="rd-spec-info">
                                    <span className="label">Guests</span>
                                    <span className="value">Up to {room.capacity}</span>
                                </div>
                            </div>
                            <div className="rd-spec-item">
                                <FaRuler />
                                <div className="rd-spec-info">
                                    <span className="label">Size</span>
                                    <span className="value">{room.size}</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="rd-description">
                            <h2>About This Room</h2>
                            <p>{room.description}</p>
                            <p>{room.longDescription}</p>
                        </div>

                        {/* Amenities */}
                        <div className="rd-amenities">
                            <h2>Amenities</h2>
                            <div className="rd-amenities-grid">
                                {room.amenities.map((amenity, index) => (
                                    <div key={index} className="rd-amenity-item">
                                        {amenity.icon}
                                        <span>{amenity.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Features */}
                        <div className="rd-features">
                            <h2>Special Features</h2>
                            <div className="rd-features-list">
                                {room.features.map((feature, index) => (
                                    <div key={index} className="rd-feature-item">
                                        <FaCheck />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="rd-sidebar">
                        <div className="rd-booking-card">
                            <div className="rd-price">
                                <span className="currency">$</span>
                                <span className="amount">{room.price}</span>
                                <span className="period">/night</span>
                            </div>
                            
                            <div className="rd-dates">
                                <div className="rd-date-group">
                                    <label>Check-in</label>
                                    <input
                                        type="date"
                                        value={checkIn}
                                        onChange={(e) => setCheckIn(e.target.value)}
                                    />
                                </div>
                                <div className="rd-date-group">
                                    <label>Check-out</label>
                                    <input
                                        type="date"
                                        value={checkOut}
                                        onChange={(e) => setCheckOut(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="rd-guests">
                                <label>Guests</label>
                                <div className="rd-guests-selector">
                                    <button onClick={() => setGuests(Math.max(1, guests - 1))}>-</button>
                                    <span>{guests}</span>
                                    <button onClick={() => setGuests(Math.min(room.capacity, guests + 1))}>+</button>
                                </div>
                            </div>

                            <button className="rd-book-btn" onClick={handleBookNow}>
                                Book Now
                            </button>

                            <div className="rd-guarantee">
                                <FaShieldAlt />
                                <div>
                                    <h4>Free Cancellation</h4>
                                    <p>Up to 24 hours before check-in</p>
                                </div>
                            </div>

                            <div className="rd-policies">
                                <h4>Hotel Policies</h4>
                                <ul>
                                    {room.policies.map((policy, index) => (
                                        <li key={index}>
                                            <FaClock />
                                            <span>{policy}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Accessibility */}
                        <div className="rd-accessibility">
                            <h4>
                                <FaWheelchair />
                                Accessibility
                            </h4>
                            <ul>
                                {room.accessibility.map((item, index) => (
                                    <li key={index}>
                                        <FaCheck />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RoomsDetails;