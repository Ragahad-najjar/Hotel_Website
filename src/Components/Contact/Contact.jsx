import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import './ContactStyle.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will contact you soon.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        });
    };

    const contactInfo = [
        {
            icon: <FaPhone />,
            title: "Phone",
            details: ["+1 (234) 567-8900", "+1 (234) 567-8901"],
            colorClass: "contact-info-blue"
        },
        {
            icon: <FaEnvelope />,
            title: "Email",
            details: ["reservations@affinityhotel.com", "info@affinityhotel.com"],
            colorClass: "contact-info-red"
        },
        {
            icon: <FaMapMarkerAlt />,
            title: "Address",
            details: ["123 Luxury Avenue", "Prestige District, City 10001"],
            colorClass: "contact-info-green"
        },
        {
            icon: <FaClock />,
            title: "Hours",
            details: ["24/7 Reception", "Concierge: 6AM-11PM"],
            colorClass: "contact-info-purple"
        }
    ];

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                {/* العنوان الرئيسي */}
                <div className="contact-header">
                    <span className="contact-subtitle">Contact Us</span>
                    <h2 className="contact-title">
                        Get in <span className="gold-text">Touch</span>
                    </h2>
                    <p className="contact-description">
                        Our dedicated team is available 24/7 to assist with reservations, 
                        inquiries, and personalized services.
                    </p>
                </div>

                <div className="contact-content">
                    {/* معلومات الاتصال */}
                    <div className="contact-info-section">
                        <div className="contact-info-grid">
                            {contactInfo.map((info, index) => (
                                <div key={index} className={`contact-info-card ${info.colorClass}`}>
                                    <div className="contact-info-icon">
                                        {info.icon}
                                    </div>
                                    <h3 className="contact-info-title">{info.title}</h3>
                                    {info.details.map((detail, idx) => (
                                        <p key={idx} className="contact-info-detail">{detail}</p>
                                    ))}
                                </div>
                            ))}
                        </div>

                        {/* خريطة */}
                        <div className="contact-map">
                            <div className="map-placeholder">
                                <FaMapMarkerAlt className="map-icon" />
                                <p className="map-text">Interactive Map Location</p>
                                <p className="map-subtext">(Interactive map integration here)</p>
                            </div>
                        </div>
                    </div>

                    {/* نموذج الاتصال */}
                    <div className="contact-form-section">
                        <div className="contact-form-container">
                            <h3 className="contact-form-title">Send us a Message</h3>
                            
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder="John Smith"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label className="form-label">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="+1 (234) 567-8900"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label className="form-label">Subject *</label>
                                        <select
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="form-select"
                                        >
                                            <option value="">Select a subject</option>
                                            <option value="reservation">Reservation Inquiry</option>
                                            <option value="event">Event Planning</option>
                                            <option value="spa">Spa Services</option>
                                            <option value="feedback">Feedback</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Message *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        className="form-textarea"
                                        placeholder="Tell us how we can assist you..."
                                    />
                                </div>

                                <div className="form-actions">
                                    <div className="form-checkbox">
                                        <input
                                            type="checkbox"
                                            id="newsletter"
                                            className="checkbox-input"
                                        />
                                        <label htmlFor="newsletter" className="checkbox-label">
                                            Subscribe to newsletter
                                        </label>
                                    </div>
                                    
                                    <button type="submit" className="submit-button">
                                        <FaPaperPlane className="submit-icon" />
                                        Send Message
                                    </button>
                                </div>
                            </form>

                            {/* وقت الاستجابة */}
                            <div className="response-time">
                                <div className="response-icon">
                                    <FaClock />
                                </div>
                                <div className="response-text">
                                    <h4 className="response-title">Response Time</h4>
                                    <p className="response-description">
                                        We typically respond within 1-2 hours during business hours
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;