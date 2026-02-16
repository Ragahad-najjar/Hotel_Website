import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FaUtensils, FaCoffee, FaWineGlassAlt, FaClock, FaPhone, 
    FaMapMarkerAlt, FaStar, FaLeaf, FaFish, FaCookieBite,
    FaBath, FaSpa, FaChild, FaSwimmer, FaDumbbell,
    FaConciergeBell, FaCalendarAlt, FaUser, FaCheck,
    FaArrowRight, FaHeart, FaRegClock, FaUsers
} from 'react-icons/fa';
import './RestaurantPageStyle.css';

const RestaurantPage = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('restaurant');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Items', icon: <FaUtensils /> },
        { id: 'breakfast', name: 'Breakfast', icon: <FaCoffee /> },
        { id: 'lunch', name: 'Lunch', icon: <FaUtensils /> },
        { id: 'dinner', name: 'Dinner', icon: <FaWineGlassAlt /> },
        { id: 'desserts', name: 'Desserts', icon: <FaCookieBite /> },
        { id: 'healthy', name: 'Healthy', icon: <FaLeaf /> },
        { id: 'seafood', name: 'Seafood', icon: <FaFish /> }
    ];
    const menuItems = [
        {
            id: 1,
            name: 'Royal Breakfast Platter',
            description: 'Eggs any style, crispy bacon, sausages, grilled tomatoes, mushrooms, and toast',
            price: 28,
            category: 'breakfast',
            image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: true,
            dietary: ['vegetarian option available'],
            calories: '850 kcal'
        },
        {
            id: 2,
            name: 'Avocado Toast',
            description: 'Sourdough bread topped with smashed avocado, poached eggs, and chili flakes',
            price: 18,
            category: 'breakfast',
            image: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: true,
            dietary: ['vegetarian'],
            calories: '450 kcal'
        },
        {
            id: 3,
            name: 'Grilled Salmon',
            description: 'Fresh Atlantic salmon with lemon butter sauce, served with seasonal vegetables',
            price: 42,
            category: 'lunch',
            image: 'https://images.pexels.com/photos/3763819/pexels-photo-3763819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: true,
            dietary: ['gluten-free'],
            calories: '620 kcal'
        },
        {
            id: 4,
            name: 'Wagyu Beef Burger',
            description: 'Premium wagyu beef patty, caramelized onions, aged cheddar, truffle aioli',
            price: 36,
            category: 'lunch',
            image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: false,
            dietary: [],
            calories: '980 kcal'
        },
        {
            id: 5,
            name: 'Lobster Thermidor',
            description: 'Whole lobster baked in a rich creamy sauce with cheese and brandy',
            price: 85,
            category: 'dinner',
            image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: true,
            dietary: ['seafood'],
            calories: '750 kcal'
        },
        {
            id: 6,
            name: 'Filet Mignon',
            description: '8oz center-cut beef tenderloin with red wine reduction and mashed potatoes',
            price: 68,
            category: 'dinner',
            image: 'https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: false,
            dietary: ['gluten-free option'],
            calories: '890 kcal'
        },
        {
            id: 7,
            name: 'Molten Chocolate Cake',
            description: 'Warm chocolate cake with a gooey center, served with vanilla ice cream',
            price: 16,
            category: 'desserts',
            image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: true,
            dietary: ['vegetarian'],
            calories: '520 kcal'
        },
        {
            id: 8,
            name: 'Mediterranean Salad',
            description: 'Fresh mixed greens, feta cheese, olives, tomatoes, and lemon vinaigrette',
            price: 22,
            category: 'healthy',
            image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: false,
            dietary: ['vegetarian', 'vegan option', 'gluten-free'],
            calories: '320 kcal'
        },
        {
            id: 9,
            name: 'Grilled Octopus',
            description: 'Tender grilled octopus with chickpea puree and paprika oil',
            price: 45,
            category: 'seafood',
            image: 'https://images.pexels.com/photos/3887985/pexels-photo-3887985.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            popular: false,
            dietary: ['seafood', 'gluten-free'],
            calories: '480 kcal'
        }
    ];
    const spaServices = [
        {
            id: 1,
            name: 'Swedish Massage',
            description: 'Relaxing full-body massage to ease tension and improve circulation',
            duration: '60 min',
            price: 120,
            image: 'https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaSpa />
        },
        {
            id: 2,
            name: 'Hot Stone Therapy',
            description: 'Heated basalt stones placed on key energy points to melt away stress',
            duration: '90 min',
            price: 160,
            image: 'https://images.pexels.com/photos/3997990/pexels-photo-3997990.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaSpa />
        },
        {
            id: 3,
            name: 'Aromatherapy Facial',
            description: 'Customized facial using essential oils to rejuvenate your skin',
            duration: '75 min',
            price: 140,
            image: 'https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaSpa />
        },
        {
            id: 4,
            name: 'Deep Tissue Massage',
            description: 'Intense massage targeting deep muscle layers and chronic tension',
            duration: '60 min',
            price: 130,
            image: 'https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaSpa />
        },
        {
            id: 5,
            name: 'Detox Body Wrap',
            description: 'Seaweed and clay wrap to eliminate toxins and hydrate skin',
            duration: '90 min',
            price: 150,
            image: 'https://images.pexels.com/photos/6621180/pexels-photo-6621180.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaSpa />
        },
        {
            id: 6,
            name: 'Couples Massage',
            description: 'Side-by-side massage in our private couples suite',
            duration: '60 min',
            price: 240,
            image: 'https://images.pexels.com/photos/3779715/pexels-photo-3779715.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaSpa />
        }
    ];
    const kidsServices = [
        {
            id: 1,
            name: 'Kids Play Area',
            description: 'Supervised indoor playground with slides, ball pits, and toys',
            ageRange: '2-8 years',
            hours: '9:00 AM - 8:00 PM',
            image: 'https://images.pexels.com/photos/3933244/pexels-photo-3933244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaChild />
        },
        {
            id: 2,
            name: 'Arts & Crafts',
            description: 'Creative sessions with painting, clay modeling, and crafts',
            ageRange: '4-12 years',
            hours: '10:00 AM, 2:00 PM, 4:00 PM',
            image: 'https://images.pexels.com/photos/3769714/pexels-photo-3769714.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaChild />
        },
        {
            id: 3,
            name: 'Kids Cooking Class',
            description: 'Fun cooking classes making pizza, cookies, and more',
            ageRange: '6-12 years',
            hours: '11:00 AM & 3:00 PM',
            image: 'https://images.pexels.com/photos/4262123/pexels-photo-4262123.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaChild />
        },
        {
            id: 4,
            name: 'Outdoor Adventures',
            description: 'Supervised outdoor games, treasure hunts, and nature walks',
            ageRange: '5-12 years',
            hours: '10:00 AM - 5:00 PM',
            image: 'https://images.pexels.com/photos/3467965/pexels-photo-3467965.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaChild />
        },
        {
            id: 5,
            name: 'Movie Nights',
            description: 'Evening movie screenings with popcorn and snacks',
            ageRange: 'All ages',
            hours: '7:00 PM - 9:00 PM',
            image: 'https://images.pexels.com/photos/3379095/pexels-photo-3379095.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaChild />
        },
        {
            id: 6,
            name: 'Babysitting Service',
            description: 'Professional in-room babysitting (advance booking required)',
            ageRange: '0-12 years',
            hours: '24/7 on request',
            image: 'https://images.pexels.com/photos/5847751/pexels-photo-5847751.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            icon: <FaChild />
        }
    ];
    const otherServices = [
        {
            id: 1,
            name: 'Infinity Pool',
            description: 'Outdoor heated pool with panoramic ocean views',
            hours: '7:00 AM - 10:00 PM',
            icon: <FaSwimmer />,
            image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        },
        {
            id: 2,
            name: 'Fitness Center',
            description: 'State-of-the-art equipment with personal trainers available',
            hours: '24/7',
            icon: <FaDumbbell />,
            image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        },
        {
            id: 3,
            name: 'Steam Room & Sauna',
            description: 'Traditional Finnish sauna and Turkish steam room',
            hours: '8:00 AM - 10:00 PM',
            icon: <FaBath />,
            image: 'https://images.pexels.com/photos/2734035/pexels-photo-2734035.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        },
        {
            id: 4,
            name: 'Concierge Service',
            description: '24/7 concierge for restaurant bookings, tours, and requests',
            hours: '24/7',
            icon: <FaConciergeBell />,
            image: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        }
    ];
    const restaurantHours = [
        { day: 'Breakfast', hours: '7:00 AM - 11:00 AM' },
        { day: 'Lunch', hours: '12:00 PM - 3:00 PM' },
        { day: 'Dinner', hours: '6:00 PM - 11:00 PM' },
        { day: 'Sunday Brunch', hours: '10:00 AM - 3:00 PM' }
    ];
    const filteredMenu = selectedCategory === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === selectedCategory);

    const handleBookService = (serviceName) => {
        alert(`Booking request sent for ${serviceName}. Our team will contact you shortly.`);
    };

    return (
        <div className="affinity-restaurant-page">
            <div className="container">
                <div className="affinity-restaurant-header">
                    <h1>Dining & <span className="gold-text">Services</span></h1>
                    <p>Experience world-class dining, relaxing spa treatments, and exciting activities for all ages</p>
                </div>
                <div className="affinity-restaurant-tabs">
                    <button 
                        className={`tab-btn ${activeTab === 'restaurant' ? 'active' : ''}`}
                        onClick={() => setActiveTab('restaurant')}
                    >
                        <FaUtensils /> Restaurant
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'spa' ? 'active' : ''}`}
                        onClick={() => setActiveTab('spa')}
                    >
                        <FaSpa /> Spa & Wellness
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'kids' ? 'active' : ''}`}
                        onClick={() => setActiveTab('kids')}
                    >
                        <FaChild /> Kids Club
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
                        onClick={() => setActiveTab('services')}
                    >
                        <FaConciergeBell /> Other Services
                    </button>
                </div>
                {activeTab === 'restaurant' && (
                    <div className="affinity-restaurant-tab-content">
                        <div className="affinity-restaurant-info">
                            <div className="info-card">
                                <FaClock />
                                <div>
                                    <h3>Opening Hours</h3>
                                    {restaurantHours.map((item, index) => (
                                        <p key={index}><strong>{item.day}:</strong> {item.hours}</p>
                                    ))}
                                </div>
                            </div>
                            <div className="info-card">
                                <FaMapMarkerAlt />
                                <div>
                                    <h3>Location</h3>
                                    <p>Main Lobby Level, The Affinity Hotel</p>
                                    <p>Ocean Front, Prestige District</p>
                                </div>
                            </div>
                            <div className="info-card">
                                <FaPhone />
                                <div>
                                    <h3>Reservations</h3>
                                    <p>+1 (234) 567-8910</p>
                                    <p>dining@affinity.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="affinity-menu-categories">
                            {categories.map(category => (
                                <button
                                    key={category.id}
                                    className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category.id)}>
                                    {category.icon}
                                    {category.name}
                                </button>
                            ))}
                        </div>
                        <div className="affinity-menu-grid">
                            {filteredMenu.map(item => (
                                <div key={item.id} className="menu-item-card">
                                    <div className="menu-item-image">
                                        <img src={item.image} alt={item.name} />
                                        {item.popular && <span className="popular-badge">Popular</span>}
                                    </div>
                                    <div className="menu-item-content">
                                        <div className="menu-item-header">
                                            <h3>{item.name}</h3>
                                            <span className="menu-item-price">${item.price}</span>
                                        </div>
                                        <p className="menu-item-description">{item.description}</p>
                                        <div className="menu-item-details">
                                            <span><FaRegClock /> {item.calories}</span>
                                            <div className="dietary-tags">
                                                {item.dietary.map((tag, idx) => (
                                                    <span key={idx} className="dietary-tag">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <button className="order-btn" onClick={() => handleBookService(item.name)}>
                                            Order Now <FaArrowRight />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {activeTab === 'spa' && (
                    <div className="affinity-spa-tab-content">
                        <div className="affinity-spa-header">
                            <h2>Luxury Spa & Wellness</h2>
                            <p>Rejuvenate your mind, body, and soul with our premium treatments</p>
                        </div>
                        <div className="affinity-spa-features">
                            <div className="feature-badge">
                                <FaLeaf /> Organic Products
                            </div>
                            <div className="feature-badge">
                                <FaUser /> Expert Therapists
                            </div>
                            <div className="feature-badge">
                                <FaHeart /> Relaxing Atmosphere
                            </div>
                            <div className="feature-badge">
                                <FaClock /> Flexible Hours
                            </div>
                        </div>
                        <div className="affinity-spa-grid">
                            {spaServices.map(service => (
                                <div key={service.id} className="spa-service-card">
                                    <div className="spa-service-image">
                                        <img src={service.image} alt={service.name} />
                                    </div>
                                    <div className="spa-service-content">
                                        <div className="spa-service-icon">
                                            {service.icon}
                                        </div>
                                        <h3>{service.name}</h3>
                                        <p>{service.description}</p>
                                        <div className="spa-service-details">
                                            <span><FaClock /> {service.duration}</span>
                                            <span className="spa-price">${service.price}</span>
                                        </div>
                                        <button className="spa-book-btn" onClick={() => handleBookService(service.name)}>
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="affinity-spa-info">
                            <div className="info-box">
                                <FaClock />
                                <div>
                                    <h4>Opening Hours</h4>
                                    <p>Daily: 9:00 AM - 9:00 PM</p>
                                </div>
                            </div>
                            <div className="info-box">
                                <FaPhone />
                                <div>
                                    <h4>Contact</h4>
                                    <p>+1 (234) 567-8920</p>
                                </div>
                            </div>
                            <div className="info-box">
                                <FaMapMarkerAlt />
                                <div>
                                    <h4>Location</h4>
                                    <p>Level 2, Wellness Wing</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {activeTab === 'kids' && (
                    <div className="affinity-kids-tab-content">
                        <div className="affinity-kids-header">
                            <h2>Kids Club & Family Activities</h2>
                            <p>Fun-filled experiences for our youngest guests</p>
                        </div>
                        <div className="affinity-kids-grid">
                            {kidsServices.map(service => (
                                <div key={service.id} className="kids-service-card">
                                    <div className="kids-service-image">
                                        <img src={service.image} alt={service.name} />
                                    </div>
                                    <div className="kids-service-content">
                                        <div className="kids-service-icon">
                                            {service.icon}
                                        </div>
                                        <h3>{service.name}</h3>
                                        <p>{service.description}</p>
                                        <div className="kids-service-details">
                                            <span><FaUsers /> Ages: {service.ageRange}</span>
                                            <span><FaClock /> {service.hours}</span>
                                        </div>
                                        <button className="kids-book-btn" onClick={() => handleBookService(service.name)}>
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="affinity-kids-info">
                            <h3>Important Information</h3>
                            <div className="info-list">
                                <p><FaCheck /> All activities are supervised by trained staff</p>
                                <p><FaCheck /> Advance booking recommended for group activities</p>
                                <p><FaCheck /> Parents must remain in the hotel during children's activities</p>
                                <p><FaCheck /> Special dietary requirements can be accommodated</p>
                            </div>
                        </div>
                    </div>
                )}
                {activeTab === 'services' && (
                    <div className="affinity-services-tab-content">
                        <div className="affinity-services-header">
                            <h2>Hotel Amenities & Services</h2>
                            <p>Everything you need for a perfect stay</p>
                        </div>
                        <div className="affinity-services-grid">
                            {otherServices.map(service => (
                                <div key={service.id} className="service-card">
                                    <div className="service-image">
                                        <img src={service.image} alt={service.name} />
                                    </div>
                                    <div className="service-content">
                                        <div className="service-icon">
                                            {service.icon}
                                        </div>
                                        <h3>{service.name}</h3>
                                        <p>{service.description}</p>
                                        <div className="service-hours">
                                            <FaClock /> {service.hours}
                                        </div>
                                        <button className="service-btn" onClick={() => handleBookService(service.name)}>
                                            Inquire
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="affinity-services-contact">
                            <h3>Need Assistance?</h3>
                            <p>Our concierge team is available 24/7 to help with any requests</p>
                            <div className="contact-buttons">
                                <button className="call-btn"><FaPhone /> Call Concierge</button>
                                <button className="email-btn"><FaMapMarkerAlt /> Visit Front Desk</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RestaurantPage;