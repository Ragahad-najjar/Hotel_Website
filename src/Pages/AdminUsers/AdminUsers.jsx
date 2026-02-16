import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FaUsers, FaUser, FaUserPlus, FaUserEdit, FaUserTimes, FaUserCheck,
    FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaBuilding,
    FaSearch, FaFilter, FaDownload, FaEye, FaEdit, FaTrash,
    FaStar, FaCalendarCheck, FaCog, FaCheck, FaTimes, FaArrowLeft,
    FaBriefcase, FaCalendarAlt, FaVenusMars, FaGlobe, FaKey,
    FaClock
} from 'react-icons/fa';
import './AdminUsersStyle.css';

const AdminUsers = () => {
    const navigate = useNavigate();
    const [showAddUserModal, setShowAddUserModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [userType, setUserType] = useState('all'); 
    const [users, setUsers] = useState([
        // ===== Staff =====
        {
            id: 1,
            name: 'Ahmed Mohammed',
            email: 'ahmed.m@affinity.com',
            phone: '+966 50 123 4567',
            role: 'staff',
            position: 'Front Desk Manager',
            department: 'Reception',
            status: 'active',
            joined: '2023-01-15',
            avatar: 'AM',
            employeeId: 'EMP-001',
            salary: '8,500 SAR',
            shift: 'Morning',
            gender: 'Male',
            nationality: 'Saudi'
        },
        {
            id: 2,
            name: 'Sarah Abdullah',
            email: 'sarah.a@affinity.com',
            phone: '+966 55 234 5678',
            role: 'staff',
            position: 'Housekeeping Supervisor',
            department: 'Housekeeping',
            status: 'active',
            joined: '2023-03-20',
            avatar: 'SA',
            employeeId: 'EMP-002',
            salary: '7,200 SAR',
            shift: 'Double Shift',
            gender: 'Female',
            nationality: 'Saudi'
        },
        {
            id: 3,
            name: 'Mohamed Ali',
            email: 'mohamed.a@affinity.com',
            phone: '+966 54 345 6789',
            role: 'staff',
            position: 'Executive Chef',
            department: 'Restaurant',
            status: 'active',
            joined: '2022-11-10',
            avatar: 'MA',
            employeeId: 'EMP-003',
            salary: '12,000 SAR',
            shift: 'Double Shift',
            gender: 'Male',
            nationality: 'Egyptian'
        },
        {
            id: 4,
            name: 'Noura Khalid',
            email: 'noura.k@affinity.com',
            phone: '+966 56 456 7890',
            role: 'staff',
            position: 'Spa Specialist',
            department: 'Spa',
            status: 'inactive',
            joined: '2023-06-05',
            avatar: 'NK',
            employeeId: 'EMP-004',
            salary: '6,800 SAR',
            shift: 'Evening',
            gender: 'Female',
            nationality: 'Saudi'
        },
        {
            id: 5,
            name: 'Omar Hassan',
            email: 'omar.h@affinity.com',
            phone: '+966 53 567 8901',
            role: 'staff',
            position: 'Maintenance Technician',
            department: 'Maintenance',
            status: 'active',
            joined: '2023-08-12',
            avatar: 'OH',
            employeeId: 'EMP-005',
            salary: '5,500 SAR',
            shift: 'Night',
            gender: 'Male',
            nationality: 'Sudanese'
        },
        // ===== Guests =====
        {
            id: 6,
            name: 'John Smith',
            email: 'john.smith@example.com',
            phone: '+1 234 567 8901',
            role: 'guest',
            status: 'active',
            bookings: 5,
            totalSpent: '$2,450',
            joined: '2024-01-15',
            avatar: 'JS',
            country: 'USA',
            lastVisit: '2024-03-10',
            preferences: 'Non-smoking room, extra pillow'
        },
        {
            id: 7,
            name: 'Sarah Johnson',
            email: 'sarah.j@example.com',
            phone: '+1 234 567 8902',
            role: 'guest',
            status: 'active',
            bookings: 3,
            totalSpent: '$1,280',
            joined: '2024-02-20',
            avatar: 'SJ',
            country: 'Canada',
            lastVisit: '2024-03-05',
            preferences: 'Vegetarian breakfast, extra towel'
        },
        {
            id: 8,
            name: 'Michael Chen',
            email: 'michael.c@example.com',
            phone: '+1 234 567 8903',
            role: 'guest',
            status: 'active',
            bookings: 4,
            totalSpent: '$3,450',
            joined: '2023-12-10',
            avatar: 'MC',
            country: 'China',
            lastVisit: '2024-02-28',
            preferences: 'Ocean view room'
        },
        {
            id: 9,
            name: 'Fatima Al-Rashid',
            email: 'fatima.r@example.com',
            phone: '+966 50 987 6543',
            role: 'guest',
            status: 'active',
            bookings: 2,
            totalSpent: '4,200 SAR',
            joined: '2024-02-05',
            avatar: 'FA',
            country: 'Saudi Arabia',
            lastVisit: '2024-03-01',
            preferences: 'Room service, mineral water'
        }
    ]);

    // User statistics
    const stats = [
        { 
            id: 1, 
            title: 'Total Users', 
            value: users.length, 
            icon: <FaUsers />, 
            change: '+5 this month', 
            color: 'gold' 
        },
        { 
            id: 2, 
            title: 'Staff', 
            value: users.filter(u => u.role === 'staff').length, 
            icon: <FaBriefcase />, 
            change: `${Math.round(users.filter(u => u.role === 'staff').length / users.length * 100)}% of total`, 
            color: 'navy' 
        },
        { 
            id: 3, 
            title: 'Guests', 
            value: users.filter(u => u.role === 'guest').length, 
            icon: <FaUser />, 
            change: `${Math.round(users.filter(u => u.role === 'guest').length / users.length * 100)}% of total`, 
            color: 'gold' 
        },
        { 
            id: 4, 
            title: 'Active Now', 
            value: users.filter(u => u.status === 'active').length, 
            icon: <FaUserCheck />, 
            change: 'Online', 
            color: 'navy' 
        }
    ];

    // Filter users
    const filteredUsers = users.filter(user => {
        // Search filter
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            const nameMatch = user.name.toLowerCase().includes(searchLower);
            const emailMatch = user.email.toLowerCase().includes(searchLower);
            const phoneMatch = user.phone.includes(searchTerm);
            const idMatch = user.role === 'staff' ? user.employeeId?.toLowerCase().includes(searchLower) : false;
            
            if (!nameMatch && !emailMatch && !phoneMatch && !idMatch) return false;
        }
        
        // Role filter (staff/guest)
        if (userType !== 'all' && user.role !== userType) return false;
        
        // Status filter
        if (statusFilter !== 'all' && user.status !== statusFilter) return false;
        
        return true;
    });

    // Add new user
    const handleAddUser = (newUser) => {
        const userWithId = {
            ...newUser,
            id: users.length + 1,
            avatar: newUser.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2),
            joined: new Date().toISOString().split('T')[0]
        };
        
        if (newUser.role === 'guest') {
            userWithId.bookings = 0;
            userWithId.totalSpent = '$0';
        }
        
        setUsers([...users, userWithId]);
        setShowAddUserModal(false);
    };

    // Edit user
    const handleEditUser = (updatedUser) => {
        setUsers(users.map(user => user.id === updatedUser.id ? updatedUser : user));
        setEditingUser(null);
    };

    // Delete user
    const handleDeleteUser = (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter(user => user.id !== userId));
        }
    };

    // Update user status
    const handleStatusChange = (userId, newStatus) => {
        setUsers(users.map(user => 
            user.id === userId ? { ...user, status: newStatus } : user
        ));
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'active':
                return <span className="affinity-user-badge active"><FaUserCheck /> Active</span>;
            case 'inactive':
                return <span className="affinity-user-badge inactive"><FaUserTimes /> Inactive</span>;
            default:
                return null;
        }
    };

    const getRoleBadge = (role) => {
        switch(role) {
            case 'staff':
                return <span className="affinity-user-role-badge staff">Staff</span>;
            case 'guest':
                return <span className="affinity-user-role-badge guest">Guest</span>;
            default:
                return null;
        }
    };

    return (
        <div className="affinity-user-management">
            {/* Header with Back Button */}
            <div className="affinity-user-header">
                <div className="affinity-user-title">
                    <FaUsers className="affinity-user-title-icon" />
                    <div>
                        <h1>User Management</h1>
                        <p>Manage staff and guests - {users.length} registered users</p>
                    </div>
                </div>
                <div className="affinity-user-actions">
                    <button className="affinity-user-export-btn">
                        <FaDownload /> Export
                    </button>
                    <button 
                        className="affinity-user-add-btn"
                        onClick={() => setShowAddUserModal(true)}
                    >
                        <FaUserPlus /> Add User
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="affinity-user-stats">
                {stats.map(stat => (
                    <div key={stat.id} className={`affinity-user-stat-card affinity-user-stat-${stat.color}`}>
                        <div className="affinity-user-stat-icon">{stat.icon}</div>
                        <div className="affinity-user-stat-info">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                            <span className="affinity-user-stat-change">{stat.change}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Search and Filters */}
            <div className="affinity-user-filters-section">
                <div className="affinity-user-search">
                    <FaSearch className="affinity-user-search-icon" />
                    <input 
                        type="text" 
                        placeholder="Search by name, email, phone or employee ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="affinity-user-filters">
                    <div className="affinity-user-filter-group">
                        <FaFilter className="affinity-user-filter-icon" />
                        <select 
                            value={userType}
                            onChange={(e) => setUserType(e.target.value)}
                            className="affinity-user-filter-select"
                        >
                            <option value="all">All Roles</option>
                            <option value="staff">Staff</option>
                            <option value="guest">Guests</option>
                        </select>
                    </div>

                    <div className="affinity-user-filter-group">
                        <FaUserCheck className="affinity-user-filter-icon" />
                        <select 
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="affinity-user-filter-select"
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Results Count */}
            <div className="affinity-user-results">
                <span>Showing {filteredUsers.length} of {users.length} users</span>
            </div>

            {/* Users Grid */}
            <div className="affinity-user-grid">
                {filteredUsers.map(user => (
                    <div key={user.id} className={`affinity-user-card ${user.role}`}>
                        <div className="affinity-user-card-header">
                            <div className="affinity-user-avatar-large">
                                {user.avatar}
                            </div>
                            <div className="affinity-user-badges">
                                {getStatusBadge(user.status)}
                                {getRoleBadge(user.role)}
                            </div>
                        </div>
                        
                        <div className="affinity-user-info">
                            <h3>{user.name}</h3>
                            
                            <div className="affinity-user-contact">
                                <p><FaEnvelope /> {user.email}</p>
                                <p><FaPhone /> {user.phone}</p>
                            </div>
                            
                            {/* Staff Information */}
                            {user.role === 'staff' && (
                                <div className="affinity-user-details staff-details">
                                    <p><FaIdCard /> <strong>Employee ID:</strong> {user.employeeId}</p>
                                    <p><FaBriefcase /> <strong>Position:</strong> {user.position}</p>
                                    <p><FaBuilding /> <strong>Department:</strong> {user.department}</p>
                                    <p><FaCalendarAlt /> <strong>Joined:</strong> {user.joined}</p>
                                    <p><FaKey /> <strong>Salary:</strong> {user.salary}</p>
                                    <p><FaClock /> <strong>Shift:</strong> {user.shift}</p>
                                    <p><FaVenusMars /> <strong>Gender:</strong> {user.gender}</p>
                                    <p><FaGlobe /> <strong>Nationality:</strong> {user.nationality}</p>
                                </div>
                            )}
                            
                            {/* Guest Information */}
                            {user.role === 'guest' && (
                                <div className="affinity-user-details guest-details">
                                    <p><FaGlobe /> <strong>Country:</strong> {user.country}</p>
                                    <p><FaCalendarCheck /> <strong>Bookings:</strong> {user.bookings}</p>
                                    <p><FaStar /> <strong>Total Spent:</strong> {user.totalSpent}</p>
                                    <p><FaCalendarAlt /> <strong>Joined:</strong> {user.joined}</p>
                                    <p><FaClock /> <strong>Last Visit:</strong> {user.lastVisit}</p>
                                    <p><FaMapMarkerAlt /> <strong>Preferences:</strong> {user.preferences}</p>
                                </div>
                            )}
                        </div>
                        
                        <div className="affinity-user-card-footer">
                            <div className="affinity-user-status-action">
                                {user.status === 'active' ? (
                                    <button 
                                        className="affinity-user-status-btn inactive"
                                        onClick={() => handleStatusChange(user.id, 'inactive')}
                                    >
                                        <FaUserTimes /> Deactivate
                                    </button>
                                ) : (
                                    <button 
                                        className="affinity-user-status-btn active"
                                        onClick={() => handleStatusChange(user.id, 'active')}
                                    >
                                        <FaUserCheck /> Activate
                                    </button>
                                )}
                            </div>
                            <div className="affinity-user-card-actions">
                                <button 
                                    className="affinity-user-action-btn edit"
                                    onClick={() => setEditingUser(user)}
                                    title="Edit"
                                >
                                    <FaUserEdit />
                                </button>
                                <button 
                                    className="affinity-user-action-btn delete"
                                    onClick={() => handleDeleteUser(user.id)}
                                    title="Delete"
                                >
                                    <FaUserTimes />
                                </button>
                                <button 
                                    className="affinity-user-action-btn view"
                                    title="View"
                                >
                                    <FaEye />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredUsers.length === 0 && (
                <div className="affinity-user-no-results">
                    <FaUsers className="affinity-user-no-results-icon" />
                    <h3>No users found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                    <button 
                        className="affinity-user-clear-btn"
                        onClick={() => {
                            setSearchTerm('');
                            setUserType('all');
                            setStatusFilter('all');
                        }}
                    >
                        Clear Filters
                    </button>
                </div>
            )}

            {/* Add/Edit User Modal */}
            {(showAddUserModal || editingUser) && (
                <div className="affinity-user-modal-overlay">
                    <div className="affinity-user-modal">
                        <div className="affinity-user-modal-header">
                            <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
                            <button 
                                className="affinity-user-modal-close"
                                onClick={() => {
                                    setShowAddUserModal(false);
                                    setEditingUser(null);
                                }}
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            const role = formData.get('role');
                            
                            const userData = {
                                id: editingUser?.id || Date.now(),
                                name: formData.get('name'),
                                email: formData.get('email'),
                                phone: formData.get('phone'),
                                role: role,
                                status: formData.get('status'),
                                ...(role === 'staff' && {
                                    position: formData.get('position'),
                                    department: formData.get('department'),
                                    employeeId: formData.get('employeeId') || `EMP-${String(users.length + 1).padStart(3, '0')}`,
                                    salary: formData.get('salary'),
                                    shift: formData.get('shift'),
                                    gender: formData.get('gender'),
                                    nationality: formData.get('nationality')
                                }),
                                ...(role === 'guest' && {
                                    country: formData.get('country'),
                                    bookings: editingUser?.bookings || 0,
                                    totalSpent: editingUser?.totalSpent || '$0',
                                    lastVisit: formData.get('lastVisit') || new Date().toISOString().split('T')[0],
                                    preferences: formData.get('preferences')
                                })
                            };
                            
                            if (editingUser) {
                                handleEditUser({ ...editingUser, ...userData });
                            } else {
                                handleAddUser(userData);
                            }
                        }}>
                            <div className="affinity-user-modal-form-grid">
                                <div className="affinity-user-form-group affinity-user-full-width">
                                    <label>Full Name *</label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        defaultValue={editingUser?.name}
                                        required 
                                        placeholder="Enter full name"
                                    />
                                </div>

                                <div className="affinity-user-form-group">
                                    <label>Email Address *</label>
                                    <input 
                                        type="email" 
                                        name="email" 
                                        defaultValue={editingUser?.email}
                                        required 
                                        placeholder="user@example.com"
                                    />
                                </div>

                                <div className="affinity-user-form-group">
                                    <label>Phone Number *</label>
                                    <input 
                                        type="tel" 
                                        name="phone" 
                                        defaultValue={editingUser?.phone}
                                        required 
                                        placeholder="+966 50 123 4567"
                                    />
                                </div>

                                <div className="affinity-user-form-group">
                                    <label>User Role *</label>
                                    <select 
                                        name="role" 
                                        defaultValue={editingUser?.role || 'guest'} 
                                        required
                                        onChange={(e) => {
                                            const role = e.target.value;
                                            const guestFields = document.querySelectorAll('.guest-only-field');
                                            const staffFields = document.querySelectorAll('.staff-only-field');
                                            
                                            guestFields.forEach(field => {
                                                field.style.display = role === 'guest' ? 'block' : 'none';
                                            });
                                            
                                            staffFields.forEach(field => {
                                                field.style.display = role === 'staff' ? 'block' : 'none';
                                            });
                                        }}
                                    >
                                        <option value="guest">Guest</option>
                                        <option value="staff">Staff</option>
                                    </select>
                                </div>

                                <div className="affinity-user-form-group">
                                    <label>Status *</label>
                                    <select name="status" defaultValue={editingUser?.status || 'active'} required>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>

                                {/* Staff Fields */}
                                <div className="staff-only-field" style={{ 
                                    display: (editingUser?.role === 'staff' || (!editingUser && false)) ? 'block' : 'none',
                                    gridColumn: 'span 2'
                                }}>
                                    <div className="affinity-user-form-row">
                                        <div className="affinity-user-form-group">
                                            <label>Employee ID</label>
                                            <input 
                                                type="text" 
                                                name="employeeId" 
                                                defaultValue={editingUser?.employeeId}
                                                placeholder="EMP-001"
                                            />
                                        </div>
                                        <div className="affinity-user-form-group">
                                            <label>Position</label>
                                            <input 
                                                type="text" 
                                                name="position" 
                                                defaultValue={editingUser?.position}
                                                placeholder="Front Desk Manager"
                                            />
                                        </div>
                                    </div>
                                    <div className="affinity-user-form-row">
                                        <div className="affinity-user-form-group">
                                            <label>Department</label>
                                            <input 
                                                type="text" 
                                                name="department" 
                                                defaultValue={editingUser?.department}
                                                placeholder="Reception"
                                            />
                                        </div>
                                        <div className="affinity-user-form-group">
                                            <label>Salary</label>
                                            <input 
                                                type="text" 
                                                name="salary" 
                                                defaultValue={editingUser?.salary}
                                                placeholder="8,500 SAR"
                                            />
                                        </div>
                                    </div>
                                    <div className="affinity-user-form-row">
                                        <div className="affinity-user-form-group">
                                            <label>Shift</label>
                                            <select name="shift" defaultValue={editingUser?.shift || 'Morning'}>
                                                <option value="Morning">Morning</option>
                                                <option value="Evening">Evening</option>
                                                <option value="Night">Night</option>
                                                <option value="Double Shift">Double Shift</option>
                                            </select>
                                        </div>
                                        <div className="affinity-user-form-group">
                                            <label>Gender</label>
                                            <select name="gender" defaultValue={editingUser?.gender || 'Male'}>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="affinity-user-form-group">
                                        <label>Nationality</label>
                                        <input 
                                            type="text" 
                                            name="nationality" 
                                            defaultValue={editingUser?.nationality}
                                            placeholder="Saudi"
                                        />
                                    </div>
                                </div>

                                {/* Guest Fields */}
                                <div className="guest-only-field" style={{ 
                                    display: (editingUser?.role === 'guest' || (!editingUser && true)) ? 'block' : 'none',
                                    gridColumn: 'span 2'
                                }}>
                                    <div className="affinity-user-form-row">
                                        <div className="affinity-user-form-group">
                                            <label>Country</label>
                                            <input 
                                                type="text" 
                                                name="country" 
                                                defaultValue={editingUser?.country}
                                                placeholder="USA, Saudi Arabia..."
                                            />
                                        </div>
                                        <div className="affinity-user-form-group">
                                            <label>Last Visit</label>
                                            <input 
                                                type="date" 
                                                name="lastVisit" 
                                                defaultValue={editingUser?.lastVisit}
                                            />
                                        </div>
                                    </div>
                                    <div className="affinity-user-form-group">
                                        <label>Preferences</label>
                                        <textarea 
                                            name="preferences" 
                                            rows="2"
                                            defaultValue={editingUser?.preferences}
                                            placeholder="Non-smoking room, extra pillow..."
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="affinity-user-modal-actions">
                                <button 
                                    type="button" 
                                    className="affinity-user-btn-secondary"
                                    onClick={() => {
                                        setShowAddUserModal(false);
                                        setEditingUser(null);
                                    }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="affinity-user-btn-primary">
                                    {editingUser ? 'Update' : 'Add User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;