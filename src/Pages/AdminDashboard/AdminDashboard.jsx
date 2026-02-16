import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FaHotel, FaUsers, FaCalendarCheck, FaDollarSign,
    FaBed, FaConciergeBell,FaPlus,FaDownload, FaBell,
    FaUser, FaUserPlus, FaUserCheck,
    FaArrowRight,FaUtensils,FaSpa} from 'react-icons/fa';
import './AdminDashboardStyle.css';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');

    // إحصائيات الفندق
    const stats = [
        { id: 1, title: 'Total Rooms', value: '124', icon: <FaHotel />, change: '+2 this week', color: 'gold' },
        { id: 2, title: 'Occupied', value: '98', icon: <FaBed />, change: '79% occupancy', color: 'navy' },
        { id: 3, title: 'Today\'s Check-ins', value: '24', icon: <FaCalendarCheck />, change: '+8 vs yesterday', color: 'gold' },
        { id: 4, title: 'Active Guests', value: '187', icon: <FaUsers />, change: '95% satisfaction', color: 'navy' },
        { id: 5, title: 'Revenue (MTD)', value: '$124.5K', icon: <FaDollarSign />, change: '+15% vs last month', color: 'gold' },
        { id: 6, title: 'Pending Requests', value: '12', icon: <FaConciergeBell />, change: '4 urgent', color: 'navy' },
        { id: 7, title: 'Total Users', value: '1,284', icon: <FaUser />, change: '+24 new', color: 'gold' },
        { id: 8, title: 'Staff On Duty', value: '42', icon: <FaUserCheck />, change: '8 departments', color: 'navy' }
    ];

    // بيانات الحجوزات الحديثة
    const recentBookings = [
        { id: 'BK1001', guest: 'John Smith', room: 'Deluxe King Suite', checkIn: '2024-03-15', checkOut: '2024-03-18', amount: '$1,350', status: 'confirmed' },
        { id: 'BK1002', guest: 'Sarah Johnson', room: 'Executive Twin Room', checkIn: '2024-03-16', checkOut: '2024-03-19', amount: '$1,140', status: 'pending' },
        { id: 'BK1003', guest: 'Michael Chen', room: 'Presidential Penthouse', checkIn: '2024-03-14', checkOut: '2024-03-17', amount: '$3,600', status: 'confirmed' },
        { id: 'BK1004', guest: 'Emily Davis', room: 'Ocean View Suite', checkIn: '2024-03-15', checkOut: '2024-03-16', amount: '$550', status: 'checked-in' },
        { id: 'BK1005', guest: 'Robert Wilson', room: 'Family Connecting Suite', checkIn: '2024-03-17', checkOut: '2024-03-20', amount: '$1,950', status: 'pending' }
    ];

    // بيانات المهام
    const tasks = [
        { id: 1, task: 'Room 502 - Cleaning requested', priority: 'high', time: '10 min ago' },
        { id: 2, task: 'Room 1201 - Room service', priority: 'medium', time: '25 min ago' },
        { id: 3, task: 'Front desk - Staff meeting', priority: 'low', time: '1 hour ago' },
        { id: 4, task: 'Pool maintenance', priority: 'high', time: '2 hours ago' }
    ];

    // نشاط اليوم
    const activities = [
        { id: 1, action: 'New booking', user: 'Jennifer Lee', target: 'Presidential Penthouse', time: '5 min ago', icon: 'booking' },
        { id: 2, action: 'Check-in', user: 'David Miller', target: 'Room 502', time: '15 min ago', icon: 'checkin' },
        { id: 3, action: 'Room service', user: 'Room 1201', target: 'Breakfast', time: '25 min ago', icon: 'service' },
        { id: 4, action: 'Payment received', user: 'Sarah Johnson', target: '$1,140', time: '35 min ago', icon: 'payment' }
    ];

    const getStatusBadge = (status) => {
        switch(status) {
            case 'confirmed':
                return <span className="affinity-dashboard-badge confirmed">Confirmed</span>;
            case 'pending':
                return <span className="affinity-dashboard-badge pending">Pending</span>;
            case 'checked-in':
                return <span className="affinity-dashboard-badge checked-in">Checked In</span>;
            default:
                return null;
        }
    };

    const getPriorityBadge = (priority) => {
        switch(priority) {
            case 'high':
                return <span className="affinity-dashboard-priority high">High</span>;
            case 'medium':
                return <span className="affinity-dashboard-priority medium">Medium</span>;
            case 'low':
                return <span className="affinity-dashboard-priority low">Low</span>;
            default:
                return null;
        }
    };

    return (
        <div className="affinity-dashboard">
            {/* Admin Header */}
            <header className="affinity-dashboard-header">
                <div className="affinity-dashboard-header-left">
                    <FaHotel className="affinity-dashboard-logo" />
                    <div>
                        <h1>Dashboard</h1>
                        <p>Welcome back, Admin</p>
                    </div>
                </div>

                <div className="affinity-dashboard-header-right">

                    <button className="affinity-dashboard-notification">
                        <FaBell />
                        <span className="affinity-dashboard-notification-badge">3</span>
                    </button>

                    <div className="affinity-dashboard-profile">
                        <div className="affinity-dashboard-avatar">AD</div>
                        <div className="affinity-dashboard-profile-info">
                            <h4>Admin User</h4>
                            <p>admin@affinity.com</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Quick Actions */}
{/*             <div className="affinity-dashboard-quick-actions">
                <button className="affinity-dashboard-quick-btn"  onClick={() => navigate('/admin/users')}>
                    <FaUserPlus /> Add User
                </button>
                <button className="affinity-dashboard-quick-btn" onClick={() => navigate('/admin/room')}>
                    <FaPlus /> Add Room
                </button>
                <button className="affinity-dashboard-quick-btn" onClick={() => navigate('/admin/restaurant')}>
                    <FaUtensils /> Manage Restaurant
                </button>
                <button className="affinity-dashboard-quick-btn" onClick={() => navigate('/admin/services')}>
                    <FaSpa /> Manage Services
                </button>
                <button className="affinity-dashboard-quick-btn">
                    <FaCalendarCheck /> New Booking
                </button>
                <button className="affinity-dashboard-quick-btn">
                    <FaDownload /> Reports
                </button>
            </div> */}

            {/* Stats Grid */}
            <div className="affinity-dashboard-stats-grid">
                {stats.map(stat => (
                    <div key={stat.id} className={`affinity-dashboard-stat-card affinity-dashboard-stat-${stat.color}`}>
                        <div className="affinity-dashboard-stat-icon">{stat.icon}</div>
                        <div className="affinity-dashboard-stat-info">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                            <span className="affinity-dashboard-stat-change">{stat.change}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="affinity-dashboard-main-grid">
                {/* Left Column */}
                <div className="affinity-dashboard-left-col">
                    {/* Recent Bookings */}
                    <div className="affinity-dashboard-card">
                        <div className="affinity-dashboard-card-header">
                            <h3>Recent Bookings</h3>
                            <button className="affinity-dashboard-view-all" onClick={() => navigate('/admin/bookings')}>
                                View All <FaArrowRight />
                            </button>
                        </div>
                        <div className="affinity-dashboard-table-container">
                            <table className="affinity-dashboard-table">
                                <thead>
                                    <tr>
                                        <th>Booking ID</th>
                                        <th>Guest</th>
                                        <th>Room</th>
                                        <th>Check-in</th>
                                        <th>Check-out</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentBookings.map(booking => (
                                        <tr key={booking.id}>
                                            <td className="affinity-dashboard-booking-id">{booking.id}</td>
                                            <td>{booking.guest}</td>
                                            <td>{booking.room}</td>
                                            <td>{booking.checkIn}</td>
                                            <td>{booking.checkOut}</td>
                                            <td className="affinity-dashboard-amount">{booking.amount}</td>
                                            <td>{getStatusBadge(booking.status)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recent Activities */}
                    <div className="affinity-dashboard-card">
                        <div className="affinity-dashboard-card-header">
                            <h3>Recent Activities</h3>
                            <button className="affinity-dashboard-view-all">
                                View All <FaArrowRight />
                            </button>
                        </div>
                        <div className="affinity-dashboard-activity-list">
                            {activities.map(activity => (
                                <div key={activity.id} className="affinity-dashboard-activity-item">
                                    <div className={`affinity-dashboard-activity-icon ${activity.icon}`}>
                                        {activity.icon === 'booking' && <FaCalendarCheck />}
                                        {activity.icon === 'checkin' && <FaUserCheck />}
                                        {activity.icon === 'service' && <FaConciergeBell />}
                                        {activity.icon === 'payment' && <FaDollarSign />}
                                    </div>
                                    <div className="affinity-dashboard-activity-details">
                                        <p>
                                            <strong>{activity.action}</strong> - {activity.user}
                                        </p>
                                        <span>{activity.target}</span>
                                    </div>
                                    <span className="affinity-dashboard-activity-time">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="affinity-dashboard-right-col">
                    {/* Occupancy Overview */}
                    <div className="affinity-dashboard-card">
                        <h3>Occupancy Overview</h3>
                        <div className="affinity-dashboard-occupancy">
                            <div className="affinity-dashboard-occupancy-item">
                                <span className="affinity-dashboard-occupancy-label">Total Rooms</span>
                                <span className="affinity-dashboard-occupancy-value">124</span>
                            </div>
                            <div className="affinity-dashboard-occupancy-item">
                                <span className="affinity-dashboard-occupancy-label">Occupied</span>
                                <span className="affinity-dashboard-occupancy-value">98</span>
                            </div>
                            <div className="affinity-dashboard-occupancy-item">
                                <span className="affinity-dashboard-occupancy-label">Available</span>
                                <span className="affinity-dashboard-occupancy-value">26</span>
                            </div>
                            <div className="affinity-dashboard-occupancy-item">
                                <span className="affinity-dashboard-occupancy-label">Maintenance</span>
                                <span className="affinity-dashboard-occupancy-value">4</span>
                            </div>
                        </div>
                        <div className="affinity-dashboard-occupancy-meter">
                            <div className="affinity-dashboard-meter-fill" style={{ width: '79%' }}>
                                79% Occupied
                            </div>
                        </div>
                    </div>

                    {/* Today's Tasks */}
                    <div className="affinity-dashboard-card">
                        <h3>Today's Tasks</h3>
                        <div className="affinity-dashboard-tasks">
                            {tasks.map(task => (
                                <div key={task.id} className="affinity-dashboard-task-item">
                                    <div className="affinity-dashboard-task-info">
                                        <p>{task.task}</p>
                                        <span className="affinity-dashboard-task-time">{task.time}</span>
                                    </div>
                                    {getPriorityBadge(task.priority)}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="affinity-dashboard-card">
                        <h3>Quick Stats</h3>
                        <div className="affinity-dashboard-quick-stats">
                            <div className="affinity-dashboard-quick-stat-item">
                                <FaUsers className="affinity-dashboard-quick-stat-icon" />
                                <div>
                                    <h4>1,284</h4>
                                    <p>Total Users</p>
                                </div>
                            </div>
                            <div className="affinity-dashboard-quick-stat-item">
                                <FaHotel className="affinity-dashboard-quick-stat-icon" />
                                <div>
                                    <h4>124</h4>
                                    <p>Total Rooms</p>
                                </div>
                            </div>
                            <div className="affinity-dashboard-quick-stat-item">
                                <FaCalendarCheck className="affinity-dashboard-quick-stat-icon" />
                                <div>
                                    <h4>156</h4>
                                    <p>Bookings This Month</p>
                                </div>
                            </div>
                            <div className="affinity-dashboard-quick-stat-item">
                                <FaDollarSign className="affinity-dashboard-quick-stat-icon" />
                                <div>
                                    <h4>$124.5K</h4>
                                    <p>Revenue MTD</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;