import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FaBed, FaHotel, FaWifi, FaSwimmingPool, FaSpa,
    FaEdit, FaTrash, FaPlus, FaSearch, FaEye,
    FaCheck, FaTimes, FaFilter, FaDownload, FaCog,
    FaUsers, FaRuler, FaBuilding, FaCoffee, FaBath,
    FaStar, FaSnowflake, FaTv, FaLock, FaPhone,
    FaConciergeBell, FaArrowLeft
} from 'react-icons/fa';
import './RoomManagementStyle.css';

const RoomManagement = () => {
    const navigate = useNavigate();
    const [showAddRoomModal, setShowAddRoomModal] = useState(false);
    const [editingRoom, setEditingRoom] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');

    // بيانات الغرف
    const [rooms, setRooms] = useState([
        {
            id: 1,
            name: 'Deluxe King Suite',
            type: 'Suite',
            price: 450,
            capacity: 2,
            size: '45 m²',
            beds: '1 King',
            status: 'available',
            rating: 4.9,
            reviews: 128,
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            amenities: ['WiFi', 'Pool', 'Spa', 'Breakfast'],
            floor: 5,
            roomNumber: '501',
            description: 'Elegant suite with panoramic city views, featuring a king-sized bed and luxurious marble bathroom.'
        },
        {
            id: 2,
            name: 'Executive Twin Room',
            type: 'Twin',
            price: 380,
            capacity: 2,
            size: '38 m²',
            beds: '2 Double',
            status: 'available',
            rating: 4.7,
            reviews: 95,
            image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            amenities: ['WiFi', 'Desk', 'Coffee'],
            floor: 3,
            roomNumber: '302',
            description: 'Perfect for colleagues or friends, featuring two double beds and a dedicated workspace.'
        },
        {
            id: 3,
            name: 'Presidential Penthouse',
            type: 'Penthouse',
            price: 1200,
            capacity: 4,
            size: '120 m²',
            beds: '1 King + 2 Single',
            status: 'occupied',
            rating: 5.0,
            reviews: 56,
            image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            amenities: ['WiFi', 'Terrace', 'Jacuzzi', 'Butler'],
            floor: 12,
            roomNumber: '1201',
            description: 'Ultimate luxury on the top floor with private terrace, Jacuzzi, and breathtaking skyline views.'
        },
        {
            id: 4,
            name: 'Family Connecting Suite',
            type: 'Family',
            price: 650,
            capacity: 5,
            size: '75 m²',
            beds: '1 King + 2 Twin',
            status: 'maintenance',
            rating: 4.8,
            reviews: 74,
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            amenities: ['WiFi', 'Kids', 'Living Area'],
            floor: 4,
            roomNumber: '405',
            description: 'Two interconnected rooms providing space and privacy for the whole family.'
        },
        {
            id: 5,
            name: 'Ocean View Suite',
            type: 'Suite',
            price: 550,
            capacity: 2,
            size: '52 m²',
            beds: '1 King',
            status: 'available',
            rating: 4.9,
            reviews: 112,
            image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            amenities: ['WiFi', 'Ocean View', 'Balcony'],
            floor: 7,
            roomNumber: '710',
            description: 'Wake up to stunning ocean views from your private balcony. Features modern coastal decor.'
        },
        {
            id: 6,
            name: 'Accessible Room',
            type: 'Accessible',
            price: 320,
            capacity: 2,
            size: '40 m²',
            beds: '2 Twin',
            status: 'available',
            rating: 4.6,
            reviews: 43,
            image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            amenities: ['WiFi', 'Wheelchair', 'Roll-in Shower'],
            floor: 1,
            roomNumber: '101',
            description: 'Thoughtfully designed room with wheelchair accessibility and roll-in shower.'
        }
    ]);

    // إحصائيات الغرف
    const stats = [
        { id: 1, title: 'Total Rooms', value: rooms.length, icon: <FaHotel />, change: '+2 this month', color: 'gold' },
        { id: 2, title: 'Available', value: rooms.filter(r => r.status === 'available').length, icon: <FaCheck />, change: `${Math.round(rooms.filter(r => r.status === 'available').length / rooms.length * 100)}% available`, color: 'navy' },
        { id: 3, title: 'Occupied', value: rooms.filter(r => r.status === 'occupied').length, icon: <FaUsers />, change: `${Math.round(rooms.filter(r => r.status === 'occupied').length / rooms.length * 100)}% occupied`, color: 'gold' },
        { id: 4, title: 'Maintenance', value: rooms.filter(r => r.status === 'maintenance').length, icon: <FaCog />, change: 'Needs attention', color: 'navy' }
    ];

    // تصفية الغرف
    const filteredRooms = rooms.filter(room => {
        if (searchTerm && !room.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
            !room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())) return false;
        if (statusFilter !== 'all' && room.status !== statusFilter) return false;
        if (typeFilter !== 'all' && room.type !== typeFilter) return false;
        return true;
    });

    // إضافة غرفة جديدة
    const handleAddRoom = (newRoom) => {
        setRooms([...rooms, { ...newRoom, id: rooms.length + 1, reviews: 0, rating: 4.5 }]);
        setShowAddRoomModal(false);
    };

    // تعديل غرفة
    const handleEditRoom = (updatedRoom) => {
        setRooms(rooms.map(room => room.id === updatedRoom.id ? updatedRoom : room));
        setEditingRoom(null);
    };

    // حذف غرفة
    const handleDeleteRoom = (roomId) => {
        if (window.confirm('Are you sure you want to delete this room?')) {
            setRooms(rooms.filter(room => room.id !== roomId));
        }
    };

    // تحديث حالة الغرفة
    const handleStatusChange = (roomId, newStatus) => {
        setRooms(rooms.map(room => 
            room.id === roomId ? { ...room, status: newStatus } : room
        ));
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'available':
                return <span className="affinity-room-badge available"><FaCheck /> Available</span>;
            case 'occupied':
                return <span className="affinity-room-badge occupied"><FaUsers /> Occupied</span>;
            case 'maintenance':
                return <span className="affinity-room-badge maintenance"><FaCog /> Maintenance</span>;
            default:
                return null;
        }
    };

    const getAmenityIcon = (amenity) => {
        if (amenity.includes('WiFi')) return <FaWifi />;
        if (amenity.includes('Pool')) return <FaSwimmingPool />;
        if (amenity.includes('Spa')) return <FaSpa />;
        if (amenity.includes('Breakfast') || amenity.includes('Coffee')) return <FaCoffee />;
        if (amenity.includes('Terrace') || amenity.includes('Balcony')) return <FaBuilding />;
        if (amenity.includes('Jacuzzi') || amenity.includes('Shower') || amenity.includes('Bath')) return <FaBath />;
        if (amenity.includes('Kids')) return <FaUsers />;
        if (amenity.includes('Desk')) return <FaConciergeBell />;
        if (amenity.includes('TV')) return <FaTv />;
        if (amenity.includes('Air') || amenity.includes('Climate')) return <FaSnowflake />;
        if (amenity.includes('Safe')) return <FaLock />;
        if (amenity.includes('Phone')) return <FaPhone />;
        return <FaCheck />;
    };

    return (
        <div className="affinity-room-management">
            {/* Header with Back Button */}
            <div className="affinity-room-header">
                <div className="affinity-room-title">
                    <FaBed className="affinity-room-title-icon" />
                    <div>
                        <h1>Room Management</h1>
                        <p>Manage all hotel rooms, suites, and amenities</p>
                    </div>
                </div>
                <div className="affinity-room-actions">
                    <button className="affinity-room-export-btn">
                        <FaDownload /> Export
                    </button>
                    <button 
                        className="affinity-room-add-btn"
                        onClick={() => setShowAddRoomModal(true)}
                    >
                        <FaPlus /> Add Room
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="affinity-room-stats">
                {stats.map(stat => (
                    <div key={stat.id} className={`affinity-room-stat-card affinity-room-stat-${stat.color}`}>
                        <div className="affinity-room-stat-icon">{stat.icon}</div>
                        <div className="affinity-room-stat-info">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                            <span className="affinity-room-stat-change">{stat.change}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Search and Filters */}
            <div className="affinity-room-filters-section">
                <div className="affinity-room-search">
                    <FaSearch className="affinity-room-search-icon" />
                    <input 
                        type="text" 
                        placeholder="Search rooms by name or number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="affinity-room-filters">
                    <div className="affinity-room-filter-group">
                        <FaFilter className="affinity-room-filter-icon" />
                        <select 
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="affinity-room-filter-select"
                        >
                            <option value="all">All Status</option>
                            <option value="available">Available</option>
                            <option value="occupied">Occupied</option>
                            <option value="maintenance">Maintenance</option>
                        </select>
                    </div>

                    <div className="affinity-room-filter-group">
                        <FaBed className="affinity-room-filter-icon" />
                        <select 
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="affinity-room-filter-select"
                        >
                            <option value="all">All Types</option>
                            <option value="Suite">Suite</option>
                            <option value="Twin">Twin</option>
                            <option value="Penthouse">Penthouse</option>
                            <option value="Family">Family</option>
                            <option value="Accessible">Accessible</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Results Count */}
            <div className="affinity-room-results">
                <span>Showing {filteredRooms.length} of {rooms.length} rooms</span>
            </div>

            {/* Rooms Grid */}
            <div className="affinity-room-grid">
                {filteredRooms.map(room => (
                    <div key={room.id} className="affinity-room-card">
                        <div className="affinity-room-image-wrapper">
                            <img src={room.image} alt={room.name} className="affinity-room-image" />
                            <div className="affinity-room-badges">
                                {getStatusBadge(room.status)}
                                <span className="affinity-room-type-badge">{room.type}</span>
                            </div>
                        </div>
                        
                        <div className="affinity-room-card-content">
                            <div className="affinity-room-card-header">
                                <div>
                                    <h3 className="affinity-room-name">{room.name}</h3>
                                    <p className="affinity-room-number">Room {room.roomNumber} | Floor {room.floor}</p>
                                </div>
                                <div className="affinity-room-rating">
                                    <FaStar className="affinity-room-rating-star" />
                                    <span>{room.rating}</span>
                                    <span className="affinity-room-reviews">({room.reviews})</span>
                                </div>
                            </div>

                            <p className="affinity-room-description">{room.description}</p>

                            <div className="affinity-room-specs">
                                <div className="affinity-room-spec-item">
                                    <FaUsers />
                                    <span>Up to {room.capacity}</span>
                                </div>
                                <div className="affinity-room-spec-item">
                                    <FaBed />
                                    <span>{room.beds}</span>
                                </div>
                                <div className="affinity-room-spec-item">
                                    <FaRuler />
                                    <span>{room.size}</span>
                                </div>
                            </div>

                            <div className="affinity-room-amenities">
                                {room.amenities.map((amenity, idx) => (
                                    <span key={idx} className="affinity-room-amenity-tag">
                                        {getAmenityIcon(amenity)}
                                        {amenity}
                                    </span>
                                ))}
                            </div>

                            <div className="affinity-room-card-footer">
                                <div className="affinity-room-price">
                                    <span className="affinity-room-price-currency">$</span>
                                    <span className="affinity-room-price-amount">{room.price}</span>
                                    <span className="affinity-room-price-period">/night</span>
                                </div>

                                <div className="affinity-room-card-actions">
                                    <button 
                                        className="affinity-room-action-btn edit"
                                        onClick={() => setEditingRoom(room)}
                                        title="Edit Room"
                                    >
                                        <FaEdit />
                                    </button>
                                    <button 
                                        className="affinity-room-action-btn delete"
                                        onClick={() => handleDeleteRoom(room.id)}
                                        title="Delete Room"
                                    >
                                        <FaTrash />
                                    </button>
                                    <button 
                                        className="affinity-room-action-btn view"
                                        title="View Details"
                                    >
                                        <FaEye />
                                    </button>
                                </div>
                            </div>

                            <div className="affinity-room-status-actions">
                                {room.status !== 'available' && (
                                    <button 
                                        className="affinity-room-status-btn available"
                                        onClick={() => handleStatusChange(room.id, 'available')}
                                    >
                                        <FaCheck /> Mark Available
                                    </button>
                                )}
                                {room.status !== 'occupied' && room.status !== 'maintenance' && (
                                    <button 
                                        className="affinity-room-status-btn occupied"
                                        onClick={() => handleStatusChange(room.id, 'occupied')}
                                    >
                                        <FaUsers /> Mark Occupied
                                    </button>
                                )}
                                {room.status !== 'maintenance' && (
                                    <button 
                                        className="affinity-room-status-btn maintenance"
                                        onClick={() => handleStatusChange(room.id, 'maintenance')}
                                    >
                                        <FaCog /> Maintenance
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredRooms.length === 0 && (
                <div className="affinity-room-no-results">
                    <FaBed className="affinity-room-no-results-icon" />
                    <h3>No rooms found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                    <button 
                        className="affinity-room-clear-btn"
                        onClick={() => {
                            setSearchTerm('');
                            setStatusFilter('all');
                            setTypeFilter('all');
                        }}
                    >
                        Clear Filters
                    </button>
                </div>
            )}

            {/* Add/Edit Room Modal */}
            {(showAddRoomModal || editingRoom) && (
                <div className="affinity-room-modal-overlay">
                    <div className="affinity-room-modal">
                        <div className="affinity-room-modal-header">
                            <h3>{editingRoom ? 'Edit Room' : 'Add New Room'}</h3>
                            <button 
                                className="affinity-room-modal-close"
                                onClick={() => {
                                    setShowAddRoomModal(false);
                                    setEditingRoom(null);
                                }}
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            const roomData = {
                                id: editingRoom?.id || Date.now(),
                                name: formData.get('name'),
                                type: formData.get('type'),
                                price: parseInt(formData.get('price')),
                                capacity: parseInt(formData.get('capacity')),
                                size: formData.get('size'),
                                beds: formData.get('beds'),
                                floor: parseInt(formData.get('floor')),
                                roomNumber: formData.get('roomNumber'),
                                status: formData.get('status'),
                                description: formData.get('description'),
                                image: formData.get('image') || 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                                amenities: formData.get('amenities').split(',').map(a => a.trim()),
                                rating: editingRoom?.rating || 4.5,
                                reviews: editingRoom?.reviews || 0
                            };
                            
                            if (editingRoom) {
                                handleEditRoom(roomData);
                            } else {
                                handleAddRoom(roomData);
                            }
                        }}>
                            <div className="affinity-room-modal-form-grid">
                                <div className="affinity-room-form-group affinity-room-full-width">
                                    <label>Room Name *</label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        defaultValue={editingRoom?.name}
                                        required 
                                        placeholder="e.g., Deluxe King Suite"
                                    />
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Room Type *</label>
                                    <select name="type" defaultValue={editingRoom?.type} required>
                                        <option value="">Select Type</option>
                                        <option value="Suite">Suite</option>
                                        <option value="Twin">Twin</option>
                                        <option value="Penthouse">Penthouse</option>
                                        <option value="Family">Family</option>
                                        <option value="Accessible">Accessible</option>
                                    </select>
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Room Number *</label>
                                    <input 
                                        type="text" 
                                        name="roomNumber" 
                                        defaultValue={editingRoom?.roomNumber}
                                        required 
                                        placeholder="e.g., 501"
                                    />
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Price per Night ($) *</label>
                                    <input 
                                        type="number" 
                                        name="price" 
                                        defaultValue={editingRoom?.price}
                                        required 
                                        min="1"
                                    />
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Capacity (Guests) *</label>
                                    <input 
                                        type="number" 
                                        name="capacity" 
                                        defaultValue={editingRoom?.capacity}
                                        required 
                                        min="1"
                                    />
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Room Size *</label>
                                    <input 
                                        type="text" 
                                        name="size" 
                                        defaultValue={editingRoom?.size}
                                        required 
                                        placeholder="e.g., 45 m²"
                                    />
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Bed Type *</label>
                                    <input 
                                        type="text" 
                                        name="beds" 
                                        defaultValue={editingRoom?.beds}
                                        required 
                                        placeholder="e.g., 1 King Bed"
                                    />
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Floor *</label>
                                    <input 
                                        type="number" 
                                        name="floor" 
                                        defaultValue={editingRoom?.floor}
                                        required 
                                        min="1"
                                    />
                                </div>

                                <div className="affinity-room-form-group">
                                    <label>Status *</label>
                                    <select name="status" defaultValue={editingRoom?.status || 'available'} required>
                                        <option value="available">Available</option>
                                        <option value="occupied">Occupied</option>
                                        <option value="maintenance">Maintenance</option>
                                    </select>
                                </div>

                                <div className="affinity-room-form-group affinity-room-full-width">
                                    <label>Description *</label>
                                    <textarea 
                                        name="description" 
                                        rows="3"
                                        defaultValue={editingRoom?.description}
                                        required 
                                        placeholder="Enter room description..."
                                    />
                                </div>

                                <div className="affinity-room-form-group affinity-room-full-width">
                                    <label>Image URL</label>
                                    <input 
                                        type="url" 
                                        name="image" 
                                        defaultValue={editingRoom?.image}
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>

                                <div className="affinity-room-form-group affinity-room-full-width">
                                    <label>Amenities (comma separated) *</label>
                                    <input 
                                        type="text" 
                                        name="amenities" 
                                        defaultValue={editingRoom?.amenities?.join(', ')}
                                        required 
                                        placeholder="WiFi, Pool, Spa, Breakfast"
                                    />
                                </div>
                            </div>

                            <div className="affinity-room-modal-actions">
                                <button 
                                    type="button" 
                                    className="affinity-room-btn-secondary"
                                    onClick={() => {
                                        setShowAddRoomModal(false);
                                        setEditingRoom(null);
                                    }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="affinity-room-btn-primary">
                                    {editingRoom ? 'Update Room' : 'Add Room'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RoomManagement;