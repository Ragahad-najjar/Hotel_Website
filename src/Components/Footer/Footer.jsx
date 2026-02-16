import React from 'react';
import { 
    FaFacebook, FaTwitter, FaInstagram, FaLinkedin, 
    FaTripadvisor, FaCcVisa, FaCcMastercard, FaCcAmex, 
    FaPaypal, FaApplePay, FaMapMarkerAlt, FaPhone, FaEnvelope
} from 'react-icons/fa';
import './FooterStyle.css';

const Footer = () => {
    const footerLinks = {
        "Hotel": ["Rooms & Suites", "Dining", "Spa & Wellness", "Events", "Gallery"],
        "Services": ["Concierge", "Airport Transfer", "Car Rental", "Tour Guide", "Room Service"],
        "Legal": ["Privacy Policy", "Terms & Conditions", "Cancellation Policy", "Cookie Policy", "Accessibility"]
    };

    const socialIcons = [
        { icon: <FaFacebook />, label: "Facebook", color: "#1877F2" },
        { icon: <FaTwitter />, label: "Twitter", color: "#1DA1F2" },
        { icon: <FaInstagram />, label: "Instagram", color: "#E4405F" },
        { icon: <FaLinkedin />, label: "LinkedIn", color: "#0A66C2" },
        { icon: <FaTripadvisor />, label: "TripAdvisor", color: "#00AF87" }
    ];

    const paymentMethods = [
        { icon: <FaCcVisa />, name: "Visa" },
        { icon: <FaCcMastercard />, name: "Mastercard" },
        { icon: <FaCcAmex />, name: "American Express" },
        { icon: <FaPaypal />, name: "PayPal" },
        { icon: <FaApplePay />, name: "Apple Pay" }
    ];

    const trustBadges = [
        { rating: "5★", label: "Luxury Rating" },
        { rating: "AAA", label: "Diamond Award" },
        { rating: "TripAdvisor", label: "Travelers' Choice" },
        { rating: "Forbes", label: "Recommended" }
    ];

    return (
        <footer className="footer">
            {/* الجزء العلوي */}
            <div className="footer-top">
                <div className="container">
                    <div className="footer-content">
                        {/* العمود الأول - الشعار */}
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <div className="footer-logo-icon">A</div>
                                <div className="footer-logo-text">
                                    <h2 className="footer-logo-title">The Affinity</h2>
                                    <p className="footer-logo-subtitle">Luxury Hotel & Resort</p>
                                </div>
                            </div>
                            
                            <p className="footer-description">
                                Experience unparalleled luxury and service at The Affinity Hotel. 
                                Your perfect getaway awaits in the heart of sophistication.
                            </p>
                            
                            {/* وسائل التواصل الاجتماعي */}
                            <div className="footer-social">
                                {socialIcons.map((social, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="social-icon"
                                        style={{ backgroundColor: social.color }}
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                            
                            {/* النشرة البريدية */}
                            <div className="footer-newsletter">
                                <h3 className="newsletter-title">Stay Updated</h3>
                                <div className="newsletter-form">
                                    <input
                                        type="email"
                                        placeholder="Your email address"
                                        className="newsletter-input"
                                    />
                                    <button className="newsletter-button">Subscribe</button>
                                </div>
                            </div>
                        </div>

                        {/* الروابط */}
                        {Object.entries(footerLinks).map(([category, links]) => (
                            <div key={category} className="footer-links">
                                <h3 className="footer-links-title">{category}</h3>
                                <ul className="footer-links-list">
                                    {links.map((link, index) => (
                                        <li key={index} className="footer-link-item">
                                            <a href="#" className="footer-link">{link}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* الفاصل */}
            <div className="footer-divider"></div>

            {/* الجزء السفلي */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        {/* حقوق النشر */}
                        <div className="footer-copyright">
                            © {new Date().getFullYear()} The Affinity Hotel. All rights reserved.
                        </div>

                        {/* طرق الدفع */}
                        <div className="footer-payments">
                            <span className="payments-label">Secure payments:</span>
                            <div className="payment-icons">
                                {paymentMethods.map((method, index) => (
                                    <div key={index} className="payment-icon" title={method.name}>
                                        {method.icon}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* روابط إضافية */}
                        <div className="footer-legal">
                            <a href="#" className="legal-link">Sitemap</a>
                            <a href="#" className="legal-link">Careers</a>
                            <a href="#" className="legal-link">Press</a>
                            <a href="#" className="legal-link">Contact</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* شهادات الجودة */}
            <div className="footer-badges">
                <div className="container">
                    <div className="badges-container">
                        {trustBadges.map((badge, index) => (
                            <div key={index} className="trust-badge">
                                <div className="badge-rating">{badge.rating}</div>
                                <div className="badge-label">{badge.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* معلومات الاتصال السريعة */}
            <div className="footer-quick-contact">
                <div className="container">
                    <div className="quick-contact-container">
                        <div className="quick-contact-item">
                            <FaMapMarkerAlt className="quick-contact-icon" />
                            <div className="quick-contact-text">
                                <p className="quick-contact-title">Location</p>
                                <p className="quick-contact-detail">123 Luxury Avenue</p>
                            </div>
                        </div>
                        
                        <div className="quick-contact-item">
                            <FaPhone className="quick-contact-icon" />
                            <div className="quick-contact-text">
                                <p className="quick-contact-title">Phone</p>
                                <p className="quick-contact-detail">+1 (234) 567-8900</p>
                            </div>
                        </div>
                        
                        <div className="quick-contact-item">
                            <FaEnvelope className="quick-contact-icon" />
                            <div className="quick-contact-text">
                                <p className="quick-contact-title">Email</p>
                                <p className="quick-contact-detail">info@affinityhotel.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;