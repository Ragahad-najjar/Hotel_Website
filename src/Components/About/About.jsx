import React from 'react';
import { FaAward, FaHeart, FaUsers, FaChartLine } from 'react-icons/fa';
import './AboutStyle.css';

const About = () => {
    const stats = [
        { number: "25+", label: "Years of Excellence", icon: <FaAward /> },
        { number: "98%", label: "Guest Satisfaction", icon: <FaHeart /> },
        { number: "50+", label: "Luxury Suites", icon: <FaUsers /> },
        { number: "24/7", label: "Concierge Service", icon: <FaChartLine /> }
    ];

    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="about-content">
                    {/* الصورة */}
                    <div className="about-image-container">
                        <img 
                            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                            alt="Lobby of The Affinity Hotel"
                            className="about-main-image"
                        />
                    </div>

                    {/* النص */}
                    <div className="about-text-container">
                        <div className="about-header">
                            <span className="section-subtitle">About Us</span>
                            <h2 className="section-title">
                                A Legacy of <span className="gold-text">Luxury</span> Hospitality
                            </h2>
                        </div>

                        <p className="about-description">
                            Since 1998, The Affinity Hotel has been redefining luxury hospitality. 
                            Nestled in the heart of the city, we offer an exquisite blend of timeless 
                            elegance and modern sophistication.
                        </p>

                        <p className="about-description">
                            Our commitment to exceptional service, attention to detail, and creating 
                            unforgettable experiences has earned us numerous awards and the loyalty 
                            of discerning travelers worldwide.
                        </p>

                        {/* الإحصائيات */}
                        <div className="stats-container">
                            {stats.map((stat, index) => (
                                <div key={index} className="stat-item">
                                    <div className="stat-icon">
                                        {stat.icon}
                                    </div>
                                    <div className="stat-number">{stat.number}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* الأزرار */}
                        <div className="about-buttons">
                            <button className="primary-about-button">
                                Our Story
                            </button>
                            <button className="secondary-about-button">
                                View Awards
                            </button>
                        </div>
                    </div>
                </div>

                {/* الميزات */}
                <div className="features-section">
                    <div className="feature-card">
                        <div className="feature-icon-large">♻️</div>
                        <h3 className="feature-title">Sustainable Luxury</h3>
                        <p className="feature-description">
                            Committed to eco-friendly practices while maintaining the highest standards of luxury.
                        </p>
                    </div>
                    
                    <div className="feature-card">
                        <div className="feature-icon-large">🍽️</div>
                        <h3 className="feature-title">Culinary Excellence</h3>
                        <p className="feature-description">
                            Award-winning restaurants featuring world-renowned chefs and locally sourced ingredients.
                        </p>
                    </div>
                    
                    <div className="feature-card">
                        <div className="feature-icon-large">🧖</div>
                        <h3 className="feature-title">Wellness Sanctuary</h3>
                        <p className="feature-description">
                            State-of-the-art spa and wellness facilities for complete rejuvenation.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;