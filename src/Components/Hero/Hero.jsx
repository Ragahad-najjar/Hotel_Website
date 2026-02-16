import React from 'react';
import { FaChevronDown, FaStar, FaWifi, FaSwimmingPool, FaSpa } from 'react-icons/fa';
import './HeroStyle.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            {/* الخلفية */}
            <div className="hero-background"></div>
            
            {/* المحتوى الرئيسي */}
            <div className="container hero-content">
                <div className="hero-text">
                    {/* الشارة */}
                    <div className="hero-badge">
                        <FaStar className="badge-star" />
                        <span>5-STAR LUXURY EXPERIENCE</span>
                    </div>
                    
                    {/* العنوان الرئيسي */}
                    <h1 className="hero-main-title">
                        Experience Timeless <span className="gold-text">Elegance</span>
                    </h1>
                    
                    {/* الوصف */}
                    <p className="hero-description">
                        Discover unparalleled luxury at The Affinity Hotel, where every moment is crafted 
                        to perfection. Your sanctuary of sophistication awaits.
                    </p>
                    
                    {/* الأزرار */}
                    <div className="hero-buttons">
                        <button className="primary-action-button">
                            Book Your Stay
                        </button>
                        <button className="secondary-action-button">
                            Explore Suites
                        </button>
                    </div>
                    
                    {/* الميزات */}
                    <div className="features-container">
                        <div className="feature-item">
                            <FaWifi className="feature-icon" />
                            <p>High-Speed WiFi</p>
                        </div>
                        <div className="feature-item">
                            <FaSwimmingPool className="feature-icon" />
                            <p>Infinity Pool</p>
                        </div>
                        <div className="feature-item">
                            <FaSpa className="feature-icon" />
                            <p>Luxury Spa</p>
                        </div>
                        <div className="feature-item">
                            <FaStar className="feature-icon" />
                            <p>24/7 Concierge</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="booking-section">
                <div className="container">
                    <div className="booking-form-wrapper">
                        <div className="booking-form">
                            <div className="form-group">
                                <label className="form-label">Check-in</label>
                                <input type="date" className="form-input" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Check-out</label>
                                <input type="date" className="form-input" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Guests</label>
                                <select className="form-select">
                                    <option>1 Guest</option>
                                    <option>2 Guests</option>
                                    <option>3 Guests</option>
                                    <option>4+ Guests</option>
                                </select>
                            </div>
                            <button className="check-availability-button">
                                Check Availability
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;