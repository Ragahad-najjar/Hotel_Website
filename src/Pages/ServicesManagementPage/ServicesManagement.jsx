import React, { useState } from 'react';
import { 
    FaSpa, FaChild, FaConciergeBell,
    FaEdit, FaTrash, FaPlus,  FaClock,
    FaDollarSign, FaUsers, FaCalendarAlt, FaSave, 
    FaExclamationTriangle, FaSearch
} from 'react-icons/fa';
import './ServicesManagementStyle.css';

const ServicesManagement = () => {
    const [activeTab, setActiveTab] = useState('spa');
    const [searchTerm, setSearchTerm] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [serviceToDelete, setServiceToDelete] = useState(null);

    const [spaServices, setSpaServices] = useState([
        {
            id: 1,
            name: 'Swedish Massage',
            description: 'Relaxing full-body massage to ease tension and improve circulation',
            duration: '60 min',
            price: 120,
            image: 'https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg',
            category: 'massage',
            status: 'active'
        },
        {
            id: 2,
            name: 'Hot Stone Therapy',
            description: 'Heated basalt stones placed on key energy points to melt away stress',
            duration: '90 min',
            price: 160,
            image: 'https://images.pexels.com/photos/6620886/pexels-photo-6620886.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            category: 'massage',
            status: 'active'
        },
        {
            id: 3,
            name: 'Aromatherapy Facial',
            description: 'Customized facial using essential oils to rejuvenate your skin',
            duration: '75 min',
            price: 140,
            image: 'https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg',
            category: 'facial',
            status: 'active'
        },
        {
            id: 4,
            name: 'Deep Tissue Massage',
            description: 'Intense massage targeting deep muscle layers and chronic tension',
            duration: '60 min',
            price: 130,
            image: 'https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg',
            category: 'massage',
            status: 'active'
        },
        {
            id: 5,
            name: 'Detox Body Wrap',
            description: 'Seaweed and clay wrap to eliminate toxins and hydrate skin',
            duration: '90 min',
            price: 150,
            image:'https://images.pexels.com/photos/6621180/pexels-photo-6621180.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            category: 'body',
            status: 'active'
        },
        {
            id: 6,
            name: 'Couples Massage',
            description: 'Side-by-side massage in our private couples suite',
            duration: '60 min',
            price: 240,
            image: 'https://images.pexels.com/photos/3779709/pexels-photo-3779709.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            category: 'massage',
            status: 'active'
        }
    ]);
    const [kidsServices, setKidsServices] = useState([
        {
            id: 1,
            name: 'Kids Play Area',
            description: 'Supervised indoor playground with slides, ball pits, and toys',
            ageRange: '2-8 years',
            hours: '9:00 AM - 8:00 PM',
            capacity: 15,
            image: 'https://images.pexels.com/photos/8613079/pexels-photo-8613079.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            status: 'active'
        },
        {
            id: 2,
            name: 'Arts & Crafts',
            description: 'Creative sessions with painting, clay modeling, and crafts',
            ageRange: '4-12 years',
            hours: '10:00 AM, 2:00 PM, 4:00 PM',
            capacity: 10,
            image: 'https://images.pexels.com/photos/3769714/pexels-photo-3769714.jpeg',
            status: 'active'
        },
        {
            id: 3,
            name: 'Kids Cooking Class',
            description: 'Fun cooking classes making pizza, cookies, and more',
            ageRange: '6-12 years',
            hours: '11:00 AM & 3:00 PM',
            capacity: 8,
            image: 'https://images.pexels.com/photos/7692895/pexels-photo-7692895.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            status: 'active'
        },
        {
            id: 4,
            name: 'Outdoor Adventures',
            description: 'Supervised outdoor games, treasure hunts, and nature walks',
            ageRange: '5-12 years',
            hours: '10:00 AM - 5:00 PM',
            capacity: 12,
            image: 'https://images.pexels.com/photos/2832585/pexels-photo-2832585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            status: 'active'
        },
        {
            id: 5,
            name: 'Movie Nights',
            description: 'Evening movie screenings with popcorn and snacks',
            ageRange: 'All ages',
            hours: '7:00 PM - 9:00 PM',
            capacity: 20,
            image: 'https://images.pexels.com/photos/7991378/pexels-photo-7991378.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            status: 'active'
        },
        {
            id: 6,
            name: 'Babysitting Service',
            description: 'Professional in-room babysitting (advance booking required)',
            ageRange: '0-12 years',
            hours: '24/7 on request',
            capacity: 1,
            image: 'https://images.pexels.com/photos/6238137/pexels-photo-6238137.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            status: 'active'
        }
    ]);
    const [otherServices, setOtherServices] = useState([
        {
            id: 1,
            name: 'Infinity Pool',
            description: 'Outdoor heated pool with panoramic ocean views',
            hours: '7:00 AM - 10:00 PM',
            location: 'Level 5',
            image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
            icon: 'pool',
            status: 'active'
        },
        {
            id: 2,
            name: 'Fitness Center',
            description: 'State-of-the-art equipment with personal trainers available',
            hours: '24/7',
            location: 'Level 4',
            image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg',
            icon: 'gym',
            status: 'active'
        },
        {
            id: 3,
            name: 'Steam Room & Sauna',
            description: 'Traditional Finnish sauna and Turkish steam room',
            hours: '8:00 AM - 10:00 PM',
            location: 'Level 4',
            image: 'https://images.pexels.com/photos/2734035/pexels-photo-2734035.jpeg',
            icon: 'sauna',
            status: 'active'
        },
        {
            id: 4,
            name: 'Concierge Service',
            description: '24/7 concierge for restaurant bookings, tours, and requests',
            hours: '24/7',
            location: 'Lobby',
            image: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg',
            icon: 'concierge',
            status: 'active'
        }
    ]);

    const [newService, setNewService] = useState({
        name: '',
        description: '',
        duration: '',
        price: '',
        ageRange: '',
        hours: '',
        capacity: '',
        location: '',
        image: '',
        status: 'active'
    });

    const tabs = [
        { id: 'spa', name: 'Spa & Wellness', icon: <FaSpa /> },
        { id: 'kids', name: 'Kids Club', icon: <FaChild /> },
        { id: 'other', name: 'Other Services', icon: <FaConciergeBell /> }
    ];

    const getCurrentServices = () => {
        switch(activeTab) {
            case 'spa': return spaServices;
            case 'kids': return kidsServices;
            case 'other': return otherServices;
            default: return [];
        }
    };

    const setCurrentServices = (services) => {
        switch(activeTab) {
            case 'spa': setSpaServices(services); break;
            case 'kids': setKidsServices(services); break;
            case 'other': setOtherServices(services); break;
        }
    };

    const filteredServices = getCurrentServices().filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddService = () => {
        const services = getCurrentServices();
        const newId = services.length + 1;
        const serviceToAdd = { ...newService, id: newId };
        
        setCurrentServices([...services, serviceToAdd]);
        resetForm();
        setShowForm(false);
    };

    const handleEditService = (service) => {
        setEditingService(service);
        setNewService(service);
        setShowForm(true);
    };

    const handleUpdateService = () => {
        const services = getCurrentServices();
        const updatedServices = services.map(s =>
            s.id === editingService.id ? newService : s
        );
        setCurrentServices(updatedServices);
        resetForm();
        setShowForm(false);
    };

    const handleDeleteClick = (service) => {
        setServiceToDelete(service);
        setShowDeleteModal(true);
    };

    const handleDeleteService = () => {
        const services = getCurrentServices();
        setCurrentServices(services.filter(s => s.id !== serviceToDelete.id));
        setShowDeleteModal(false);
        setServiceToDelete(null);
    };

    const handleToggleStatus = (serviceId) => {
        const services = getCurrentServices();
        const updatedServices = services.map(s =>
            s.id === serviceId ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s
        );
        setCurrentServices(updatedServices);
    };

    const resetForm = () => {
        setNewService({
            name: '',
            description: '',
            duration: '',
            price: '',
            ageRange: '',
            hours: '',
            capacity: '',
            location: '',
            image: '',
            status: 'active'
        });
        setEditingService(null);
    };

    return (
        <div className="services-management">
            <div className="management-header">
                <div className="header-title">
                    <h1><FaConciergeBell /> Services Management</h1>
                </div>
                <div className="header-actions">
                    {!showForm && (
                        <button 
                            className="btn-primary"
                            onClick={() => {
                                resetForm();
                                setShowForm(true);
                            }}
                        >
                            <FaPlus /> Add New Service
                        </button>
                    )}
                </div>
            </div>

            <div className="services-tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}>
                        {tab.icon} {tab.name}
                    </button>
                ))}
            </div>
            {!showForm ? (
                <>
                    <div className="management-toolbar">
                    </div>
                    <div className="services-grid">
                        {filteredServices.map(service => (
                            <div key={service.id} className="service-card">
                                {service.image && (
                                    <div className="service-image">
                                        <img src={service.image} alt={service.name} />
                                        <div className="service-image-badges">
                                            <span className={`service-image-badge ${service.status}`}>
                                                {service.status}
                                            </span>
                                        </div>
                                    </div>
                                )}
                                <div className="service-content">
                                    <div className="service-header">
                                        <h3>{service.name}</h3>
                                    </div>
                                    
                                    <p className="service-description">{service.description}</p>
                                    
                                    <div className="service-details">
                                        {service.duration && (
                                            <span><FaClock /> {service.duration}</span>
                                        )}
                                        {service.price && (
                                            <span><FaDollarSign /> ${service.price}</span>
                                        )}
                                        {service.ageRange && (
                                            <span><FaUsers /> Ages: {service.ageRange}</span>
                                        )}
                                        {service.hours && (
                                            <span><FaClock /> {service.hours}</span>
                                        )}
                                        {service.capacity && (
                                            <span><FaUsers /> Capacity: {service.capacity}</span>
                                        )}
                                        {service.location && (
                                            <span><FaCalendarAlt /> {service.location}</span>
                                        )}
                                    </div>

                                    <div className="service-actions">
                                        <button 
                                            className="btn-icon edit"
                                            onClick={() => handleEditService(service)}
                                            title="Edit"
                                        >
                                            <FaEdit />
                                        </button>
                                        <button 
                                            className="btn-icon delete"
                                            onClick={() => handleDeleteClick(service)}
                                            title="Delete"
                                        >
                                            <FaTrash />
                                        </button>
                                        <button 
                                            className="btn-icon status"
                                            onClick={() => handleToggleStatus(service.id)}
                                            title="Toggle Status"
                                        >
                                            {service.status === 'active' ? '🟢' : '🔴'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="service-form">
                    <h2>{editingService ? 'Edit Service' : 'Add New Service'}</h2>
                    
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Service Name *</label>
                            <input
                                type="text"
                                value={newService.name}
                                onChange={(e) => setNewService({...newService, name: e.target.value})}
                                placeholder="Enter service name"
                            />
                        </div>

                        {activeTab === 'spa' && (
                            <>
                                <div className="form-group">
                                    <label>Duration</label>
                                    <input
                                        type="text"
                                        value={newService.duration}
                                        onChange={(e) => setNewService({...newService, duration: e.target.value})}
                                        placeholder="e.g., 60 min"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Price ($)</label>
                                    <input
                                        type="number"
                                        value={newService.price}
                                        onChange={(e) => setNewService({...newService, price: e.target.value})}
                                        placeholder="0.00"
                                    />
                                </div>
                            </>
                        )}

                        {activeTab === 'kids' && (
                            <>
                                <div className="form-group">
                                    <label>Age Range</label>
                                    <input
                                        type="text"
                                        value={newService.ageRange}
                                        onChange={(e) => setNewService({...newService, ageRange: e.target.value})}
                                        placeholder="e.g., 4-8 years"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Hours</label>
                                    <input
                                        type="text"
                                        value={newService.hours}
                                        onChange={(e) => setNewService({...newService, hours: e.target.value})}
                                        placeholder="e.g., 9:00 AM - 5:00 PM"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Capacity</label>
                                    <input
                                        type="number"
                                        value={newService.capacity}
                                        onChange={(e) => setNewService({...newService, capacity: e.target.value})}
                                        placeholder="Max participants"
                                    />
                                </div>
                            </>
                        )}

                        {activeTab === 'other' && (
                            <>
                                <div className="form-group">
                                    <label>Hours</label>
                                    <input
                                        type="text"
                                        value={newService.hours}
                                        onChange={(e) => setNewService({...newService, hours: e.target.value})}
                                        placeholder="e.g., 24/7"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Location</label>
                                    <input
                                        type="text"
                                        value={newService.location}
                                        onChange={(e) => setNewService({...newService, location: e.target.value})}
                                        placeholder="e.g., Level 2"
                                    />
                                </div>
                            </>
                        )}

                        <div className="form-group full-width">
                            <label>Description *</label>
                            <textarea
                                value={newService.description}
                                onChange={(e) => setNewService({...newService, description: e.target.value})}
                                placeholder="Enter service description"
                                rows="3"
                            />
                        </div>

                        <div className="form-group full-width">
                            <label>Image URL</label>
                            <div className="image-upload">
                                <input
                                    type="text"
                                    value={newService.image}
                                    onChange={(e) => setNewService({...newService, image: e.target.value})}
                                    placeholder="Enter image URL"
                                />
                                {newService.image && (
                                    <img src={newService.image} alt="Preview" className="image-preview" />
                                )}
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Status</label>
                            <select
                                value={newService.status}
                                onChange={(e) => setNewService({...newService, status: e.target.value})}
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button 
                            className="btn-primary"
                            onClick={editingService ? handleUpdateService : handleAddService}
                        >
                            <FaSave /> {editingService ? 'Update Service' : 'Add Service'}
                        </button>
                        <button 
                            className="btn-secondary"
                            onClick={() => {
                                setShowForm(false);
                                resetForm();
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
            {showDeleteModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <FaExclamationTriangle className="modal-icon warning" />
                        <h3>Confirm Delete</h3>
                        <p>Are you sure you want to delete "{serviceToDelete?.name}"? This action cannot be undone.</p>
                        <div className="modal-actions">
                            <button 
                                className="btn-danger"
                                onClick={handleDeleteService}
                            >
                                Delete
                            </button>
                            <button 
                                className="btn-secondary"
                                onClick={() => setShowDeleteModal(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ServicesManagement;