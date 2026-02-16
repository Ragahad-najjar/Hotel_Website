import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
    FaCalendarAlt, FaUsers, FaBed, FaUser, 
    FaEnvelope, FaPhone, FaCreditCard, FaLock,
    FaCheck, FaArrowLeft, FaMapMarkerAlt, FaStar
} from 'react-icons/fa';
import './BookingPageStyle.css';

const BookingPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // استقبال بيانات الغرفة من الـ state
    const roomData = location.state;
    
    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        roomId: roomData?.roomId || null,
        roomName: roomData?.roomName || '',
        checkIn: '',
        checkOut: '',
        guests: roomData?.maxGuests ? Math.min(2, roomData.maxGuests) : 2,
        rooms: 1,
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        country: '',
        specialRequests: '',
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
        acceptTerms: false
    });

    // بيانات الغرفة المعروضة في الـ sidebar
    const selectedRoom = {
        id: roomData?.roomId || 1,
        name: roomData?.roomName || 'Deluxe King Suite',
        price: roomData?.roomPrice || 450,
        image: roomData?.roomImage || 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setBookingData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleNext = () => {
        setStep(prev => prev + 1);
        window.scrollTo(0, 0);
    };

    const handleBack = () => {
        if (step === 1) {
            navigate('/rooms');
        } else {
            setStep(prev => prev - 1);
            window.scrollTo(0, 0);
        }
    };

    // ✅ الفنكشن المهم - بس يعرض alert وما ينقل لصفحة ثانية
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // ✅ عرض رسالة التأكيد باللغة الإنجليزية
        alert(`✅ Booking confirmed successfully for ${selectedRoom.name}!`);
        
        // ✅ تخزين الحجز في localStorage
        const newBooking = {
            id: 'BK' + Math.floor(Math.random() * 10000),
            roomName: selectedRoom.name,
            image: selectedRoom.image,
            checkIn: bookingData.checkIn,
            checkOut: bookingData.checkOut,
            guests: bookingData.guests,
            price: selectedRoom.price * 2 + Math.round(selectedRoom.price * 2 * 0.12),
            status: 'confirmed',
            location: '5th Avenue, Prestige District, City'
        };
        
        // جلب الحجوزات السابقة من localStorage
        const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        // إضافة الحجز الجديد
        existingBookings.push(newBooking);
        // حفظ في localStorage
        localStorage.setItem('bookings', JSON.stringify(existingBookings));
        
        // ✅ ❗ هنا التعديل المهم - بدل ما نعمل navigate، بنروح للخطوة 4
        setStep(4);
        window.scrollTo(0, 0);
    };

    // حساب إجمالي السعر
    const calculateTotal = () => {
        const nights = 2;
        return selectedRoom.price * nights + Math.round(selectedRoom.price * nights * 0.12);
    };

    return (
        <section className="booking-page">
            <div className="container">
                {/* Header */}
                <div className="booking-header">
                    <button className="back-button" onClick={handleBack}>
                        <FaArrowLeft /> Back
                    </button>
                    <h1 className="booking-title">
                        Complete Your <span className="gold-text">Booking</span>
                    </h1>
                    <p className="booking-subtitle">
                        You're just a few steps away from your perfect stay
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="booking-progress">
                    <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                        <div className="step-number">{step > 1 ? <FaCheck /> : '1'}</div>
                        <span className="step-label">Room & Dates</span>
                    </div>
                    <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                        <div className="step-number">{step > 2 ? <FaCheck /> : '2'}</div>
                        <span className="step-label">Guest Info</span>
                    </div>
                    <div className={`progress-step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
                        <div className="step-number">{step > 3 ? <FaCheck /> : '3'}</div>
                        <span className="step-label">Payment</span>
                    </div>
                    <div className={`progress-step ${step >= 4 ? 'active' : ''}`}>
                        <div className="step-number">4</div>
                        <span className="step-label">Confirmation</span>
                    </div>
                </div>

                <div className="booking-layout">
                    {/* Main Content - Forms */}
                    <div className="booking-main">
                        {/* Step 1: Room & Dates */}
                        {step === 1 && (
                            <div className="booking-form-container">
                                <h2 className="form-section-title">Select Your Dates</h2>
                                
                                <div className="date-selection">
                                    <div className="date-input-card">
                                        <label className="date-label">
                                            <FaCalendarAlt /> Check-in
                                        </label>
                                        <input
                                            type="date"
                                            name="checkIn"
                                            value={bookingData.checkIn}
                                            onChange={handleChange}
                                            className="date-input"
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    <div className="date-input-card">
                                        <label className="date-label">
                                            <FaCalendarAlt /> Check-out
                                        </label>
                                        <input
                                            type="date"
                                            name="checkOut"
                                            value={bookingData.checkOut}
                                            onChange={handleChange}
                                            className="date-input"
                                            min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                </div>

                                <div className="guests-rooms-selection">
                                    <div className="selection-card">
                                        <label className="selection-label">
                                            <FaUsers /> Guests
                                        </label>
                                        <div className="counter-selector">
                                            <button 
                                                className="counter-btn"
                                                onClick={() => setBookingData(prev => ({
                                                    ...prev,
                                                    guests: Math.max(1, prev.guests - 1)
                                                }))}
                                            >
                                                -
                                            </button>
                                            <span className="counter-value">{bookingData.guests}</span>
                                            <button 
                                                className="counter-btn"
                                                onClick={() => setBookingData(prev => ({
                                                    ...prev,
                                                    guests: Math.min(selectedRoom.maxGuests || 4, prev.guests + 1)
                                                }))}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="selection-card">
                                        <label className="selection-label">
                                            <FaBed /> Rooms
                                        </label>
                                        <div className="counter-selector">
                                            <button 
                                                className="counter-btn"
                                                onClick={() => setBookingData(prev => ({
                                                    ...prev,
                                                    rooms: Math.max(1, prev.rooms - 1)
                                                }))}
                                            >
                                                -
                                            </button>
                                            <span className="counter-value">{bookingData.rooms}</span>
                                            <button 
                                                className="counter-btn"
                                                onClick={() => setBookingData(prev => ({
                                                    ...prev,
                                                    rooms: prev.rooms + 1
                                                }))}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="special-requests">
                                    <label className="requests-label">Special Requests (Optional)</label>
                                    <textarea
                                        name="specialRequests"
                                        value={bookingData.specialRequests}
                                        onChange={handleChange}
                                        className="requests-textarea"
                                        placeholder="Any special requirements? (e.g., dietary restrictions, accessibility needs, celebrations)"
                                        rows="4"
                                    />
                                </div>

                                <button 
                                    className="continue-button"
                                    onClick={handleNext}
                                    disabled={!bookingData.checkIn || !bookingData.checkOut}
                                >
                                    Continue to Guest Info
                                </button>
                            </div>
                        )}

                        {/* Step 2: Guest Information */}
                        {step === 2 && (
                            <div className="booking-form-container">
                                <h2 className="form-section-title">Guest Information</h2>
                                
                                <div className="guest-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <FaUser /> First Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={bookingData.firstName}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="John"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">
                                                <FaUser /> Last Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={bookingData.lastName}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="Doe"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <FaEnvelope /> Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={bookingData.email}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="john.doe@example.com"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">
                                                <FaPhone /> Phone Number *
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={bookingData.phone}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="+1 234 567 8900"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Country of Residence *</label>
                                        <select
                                            name="country"
                                            value={bookingData.country}
                                            onChange={handleChange}
                                            className="form-select"
                                            required
                                        >
                                            <option value="">Select Country</option>
                                            <option value="US">United States</option>
                                            <option value="UK">United Kingdom</option>
                                            <option value="CA">Canada</option>
                                            <option value="AU">Australia</option>
                                            <option value="AE">UAE</option>
                                            <option value="SA">Saudi Arabia</option>
                                            <option value="JO">Jordan</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-navigation">
                                    <button className="back-button-form" onClick={handleBack}>
                                        Back
                                    </button>
                                    <button 
                                        className="continue-button"
                                        onClick={handleNext}
                                        disabled={!bookingData.firstName || !bookingData.lastName || !bookingData.email || !bookingData.phone || !bookingData.country}
                                    >
                                        Continue to Payment
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Payment */}
                        {step === 3 && (
                            <div className="booking-form-container">
                                <h2 className="form-section-title">Payment Information</h2>
                                
                                <div className="payment-methods">
                                    <div className="payment-method active">
                                        <FaCreditCard /> Credit Card
                                    </div>
                                    <div className="payment-method">
                                        <FaLock /> PayPal
                                    </div>
                                </div>

                                <div className="payment-form">
                                    <div className="form-group">
                                        <label className="form-label">Card Number *</label>
                                        <input
                                            type="text"
                                            name="cardNumber"
                                            value={bookingData.cardNumber}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="1234 5678 9012 3456"
                                            maxLength="19"
                                        />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Cardholder Name *</label>
                                            <input
                                                type="text"
                                                name="cardName"
                                                value={bookingData.cardName}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Expiry Date *</label>
                                            <input
                                                type="text"
                                                name="expiryDate"
                                                value={bookingData.expiryDate}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="MM/YY"
                                                maxLength="5"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">CVV *</label>
                                            <input
                                                type="password"
                                                name="cvv"
                                                value={bookingData.cvv}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="123"
                                                maxLength="3"
                                            />
                                        </div>
                                    </div>

                                    <div className="terms-checkbox">
                                        <input
                                            type="checkbox"
                                            name="acceptTerms"
                                            id="acceptTerms"
                                            checked={bookingData.acceptTerms}
                                            onChange={handleChange}
                                            className="checkbox-input"
                                        />
                                        <label htmlFor="acceptTerms" className="checkbox-label">
                                            I confirm that I have read and accept the 
                                            <a href="/terms" className="terms-link"> Terms & Conditions</a> and 
                                            <a href="/privacy" className="terms-link"> Privacy Policy</a>
                                        </label>
                                    </div>
                                </div>

                                <div className="form-navigation">
                                    <button className="back-button-form" onClick={handleBack}>
                                        Back
                                    </button>
                                    <button 
                                        className="continue-button"
                                        onClick={handleSubmit}
                                        disabled={!bookingData.cardNumber || !bookingData.cardName || !bookingData.expiryDate || !bookingData.cvv || !bookingData.acceptTerms}
                                    >
                                        Confirm & Pay ${calculateTotal()}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Confirmation */}
                        {step === 4 && (
                            <div className="confirmation-container">
                                <div className="confirmation-icon">
                                    <FaCheck />
                                </div>
                                <h2 className="confirmation-title">Booking Confirmed!</h2>
                                <p className="confirmation-message">
                                    ✅ Your booking has been successfully confirmed for {selectedRoom.name}!
                                </p>
                                <div className="confirmation-details">
                                    <p><strong>Booking Reference:</strong> #BK{Math.floor(Math.random() * 10000)}</p>
                                    <p><strong>Hotel:</strong> The Affinity Luxury Hotel & Resort</p>
                                    <p><strong>Room:</strong> {selectedRoom.name}</p>
                                    <p><strong>Check-in:</strong> {bookingData.checkIn}</p>
                                    <p><strong>Check-out:</strong> {bookingData.checkOut}</p>
                                    <p><strong>Guests:</strong> {bookingData.guests}</p>
                                    <p><strong>Total:</strong> ${calculateTotal()}</p>
                                </div>
                                <div className="confirmation-actions">
                                    <button 
                                        className="dashboard-button"
                                        onClick={() => navigate('/my-bookings')}
                                    >
                                        View My Bookings
                                    </button>
                                    <button 
                                        className="home-button"
                                        onClick={() => navigate('/')}
                                    >
                                        Return to Home
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar - Booking Summary */}
                    <div className="booking-sidebar">
                        <div className="summary-card">
                            <h3 className="summary-title">Your Booking Summary</h3>
                            
                            <div className="room-summary">
                                <img 
                                    src={selectedRoom.image} 
                                    alt={selectedRoom.name}
                                    className="room-summary-image"
                                />
                                <div className="room-summary-info">
                                    <h4 className="room-summary-name">{selectedRoom.name}</h4>
                                    <div className="room-summary-rating">
                                        <FaStar className="star-icon" />
                                        <FaStar className="star-icon" />
                                        <FaStar className="star-icon" />
                                        <FaStar className="star-icon" />
                                        <FaStar className="star-icon" />
                                        <span>5.0</span>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-details">
                                <div className="summary-row">
                                    <span>Check-in</span>
                                    <span className="summary-value">{bookingData.checkIn || 'Not selected'}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Check-out</span>
                                    <span className="summary-value">{bookingData.checkOut || 'Not selected'}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Guests</span>
                                    <span className="summary-value">{bookingData.guests} guests</span>
                                </div>
                                <div className="summary-row">
                                    <span>Rooms</span>
                                    <span className="summary-value">{bookingData.rooms} room(s)</span>
                                </div>
                                <div className="summary-row">
                                    <span>Nights</span>
                                    <span className="summary-value">2 nights</span>
                                </div>
                            </div>

                            <div className="price-breakdown">
                                <div className="price-row">
                                    <span>Room rate (2 nights)</span>
                                    <span>${selectedRoom.price * 2}</span>
                                </div>
                                <div className="price-row">
                                    <span>Taxes & fees</span>
                                    <span>${Math.round(selectedRoom.price * 2 * 0.12)}</span>
                                </div>
                                <div className="price-row total">
                                    <span>Total</span>
                                    <span>${calculateTotal()}</span>
                                </div>
                            </div>

                            <div className="cancellation-policy">
                                <FaLock className="lock-icon" />
                                <div>
                                    <h4>Free Cancellation</h4>
                                    <p>Cancel up to 24 hours before check-in for a full refund</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingPage;