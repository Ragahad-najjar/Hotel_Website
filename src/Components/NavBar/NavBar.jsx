// Components/NavBar/NavBar.jsx
import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaHotel, FaPhone, FaEnvelope } from 'react-icons/fa';
import { MdDashboard, MdRestaurant, MdRoomService, MdPeople, MdBookOnline } from 'react-icons/md';
import './NavBarStyle.css';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const adminPaths = [
            '/admin',
            '/admin/room',
            '/admin/users',
            '/admin/restaurant',
            '/admin/services'
        ];
        
        const currentPath = location.pathname;
        const isAdminPath = adminPaths.some(path => currentPath.startsWith(path));
        setIsAdmin(isAdminPath);
    }, [location]);

    const handleBookNow = () => {
        navigate('/booking');
        setIsMenuOpen(false);
    };

    const handleNavigation = (path) => {
        navigate(path);
        setIsMenuOpen(false);
    };

    const userLinks = [
        { path: '/', label: 'Home' },
        { path: '/rooms', label: 'Rooms & Suites' },
        { path: '/restaurant', label: 'Restaurant' }
    ];

    const adminLinks = [
        { path: '/admin', label: 'Dashboard', icon: <MdDashboard /> },
        { path: '/admin/room', label: 'Rooms', icon: <FaHotel /> },
        { path: '/admin/restaurant', label: 'Restaurant', icon: <MdRestaurant /> },
        { path: '/admin/services', label: 'Services', icon: <MdRoomService /> },
        { path: '/admin/users', label: 'Users', icon: <MdPeople /> }
    ];

    const navLinks = isAdmin ? adminLinks : userLinks;

    return (
        <nav className={`navbar ${isAdmin ? 'admin-navbar' : ''}`}>
            <div className="container navbar-container">
                {/* Logo على اليسار */}
                <div className="logo-container" onClick={() => handleNavigation('/')}>
                    <FaHotel className="logo-icon" />
                    <div className="logo-text">
                        <h1 className="logo-title">The Affinity</h1>
                        <p className="logo-subtitle">LUXURY HOTEL & RESORT</p>
                    </div>
                </div>

                {/* القائمة في النص */}
                <div className="desktop-menu">
                    {navLinks.map((link) => (
                        <button
                            key={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                            onClick={() => handleNavigation(link.path)}
                        >
                            {link.icon && <span className="nav-icon">{link.icon}</span>}
                            {link.label}
                        </button>
                    ))}
                </div>

                {/* الجهة اليمنى - My Bookings للمستخدم / فارغ للأدمن */}
                <div className="right-section">
                    {!isAdmin && (
                        <button 
                            className={`nav-link my-bookings-link ${location.pathname === '/my-bookings' ? 'active' : ''}`}
                            onClick={() => handleNavigation('/my-bookings')}
                        >
                            <MdBookOnline className="nav-icon" />
                            My Bookings
                        </button>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button className="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="mobile-menu">
                    {navLinks.map((link) => (
                        <button
                            key={link.path}
                            className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                            onClick={() => handleNavigation(link.path)}
                        >
                            {link.icon && <span className="mobile-nav-icon">{link.icon}</span>}
                            {link.label}
                        </button>
                    ))}
                    
                    {!isAdmin && (
                        <>
                            <button
                                className={`mobile-nav-link ${location.pathname === '/my-bookings' ? 'active' : ''}`}
                                onClick={() => handleNavigation('/my-bookings')}
                            >
                                <MdBookOnline className="mobile-nav-icon" />
                                My Bookings
                            </button>
                            <div className="mobile-contact">
                                <div className="mobile-phone">
                                    <FaPhone />
                                    <span>+1 (234) 567-8900</span>
                                </div>
                                <div className="mobile-email">
                                    <FaEnvelope />
                                    <span>info@affinityhotel.com</span>
                                </div>
                                <button className="mobile-book-button" onClick={handleBookNow}>
                                    Book Now
                                </button>
                            </div>
                        </>
                    )}
                    
                    {isAdmin && (
                        <div className="mobile-admin-footer">
                            <p>Admin Panel</p>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;