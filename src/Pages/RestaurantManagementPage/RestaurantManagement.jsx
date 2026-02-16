// admin/pages/RestaurantManagement.jsx
import React, { useState } from 'react';
import { 
    FaEdit, FaTrash, FaPlus, FaSearch, FaFilter,
    FaUtensils, FaSave, FaTimes, FaChevronLeft, FaChevronRight,
    FaExclamationTriangle
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './RestaurantManagementStyle.css';

const RestaurantManagement = () => {
    const navigate = useNavigate();
    const [view, setView] = useState('list'); 
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const itemsPerPage = 10;
    
    const [menuItems, setMenuItems] = useState([
        {
            id: 1,
            name: 'Royal Breakfast Platter',
            description: 'Eggs any style, crispy bacon, sausages, grilled tomatoes, mushrooms, and toast',
            price: 28,
            category: 'breakfast',
            image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
            popular: true,
            dietary: ['vegetarian option available'],
            calories: '850 kcal',
            status: 'active'
        },
        {
            id: 2,
            name: 'Avocado Toast',
            description: 'Sourdough bread topped with smashed avocado, poached eggs, and chili flakes',
            price: 18,
            category: 'breakfast',
            image: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg',
            popular: true,
            dietary: ['vegetarian'],
            calories: '450 kcal',
            status: 'active'
        },
        {
            id: 3,
            name: 'Grilled Salmon',
            description: 'Fresh Atlantic salmon with lemon butter sauce, served with seasonal vegetables',
            price: 42,
            category: 'lunch',
            image: 'https://images.pexels.com/photos/3763819/pexels-photo-3763819.jpeg',
            popular: true,
            dietary: ['gluten-free'],
            calories: '620 kcal',
            status: 'active'
        },
        {
            id: 4,
            name: 'Wagyu Beef Burger',
            description: 'Premium wagyu beef patty, caramelized onions, aged cheddar, truffle aioli',
            price: 36,
            category: 'lunch',
            image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg',
            popular: false,
            dietary: [],
            calories: '980 kcal',
            status: 'active'
        },
        {
            id: 5,
            name: 'Lobster Thermidor',
            description: 'Whole lobster baked in a rich creamy sauce with cheese and brandy',
            price: 85,
            category: 'dinner',
            image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg',
            popular: true,
            dietary: ['seafood'],
            calories: '750 kcal',
            status: 'active'
        },
        {
            id: 6,
            name: 'Filet Mignon',
            description: '8oz center-cut beef tenderloin with red wine reduction and mashed potatoes',
            price: 68,
            category: 'dinner',
            image: 'https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg',
            popular: false,
            dietary: ['gluten-free option'],
            calories: '890 kcal',
            status: 'active'
        },
        {
            id: 7,
            name: 'Molten Chocolate Cake',
            description: 'Warm chocolate cake with a gooey center, served with vanilla ice cream',
            price: 16,
            category: 'desserts',
            image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
            popular: true,
            dietary: ['vegetarian'],
            calories: '520 kcal',
            status: 'active'
        },
        {
            id: 8,
            name: 'Mediterranean Salad',
            description: 'Fresh mixed greens, feta cheese, olives, tomatoes, and lemon vinaigrette',
            price: 22,
            category: 'healthy',
            image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg',
            popular: false,
            dietary: ['vegetarian', 'vegan option', 'gluten-free'],
            calories: '320 kcal',
            status: 'active'
        },
        {
            id: 9,
            name: 'Grilled Octopus',
            description: 'Tender grilled octopus with chickpea puree and paprika oil',
            price: 45,
            category: 'seafood',
            image: 'https://images.pexels.com/photos/3887985/pexels-photo-3887985.jpeg',
            popular: false,
            dietary: ['seafood', 'gluten-free'],
            calories: '480 kcal',
            status: 'active'
        }
    ]);

    const [newMenuItem, setNewMenuItem] = useState({
        name: '',
        description: '',
        price: '',
        category: 'breakfast',
        image: '',
        popular: false,
        dietary: [],
        calories: '',
        status: 'active'
    });

    const categories = [
        { id: 'all', name: 'All Categories' },
        { id: 'breakfast', name: 'Breakfast' },
        { id: 'lunch', name: 'Lunch' },
        { id: 'dinner', name: 'Dinner' },
        { id: 'desserts', name: 'Desserts' },
        { id: 'healthy', name: 'Healthy' },
        { id: 'seafood', name: 'Seafood' }
    ];

    const dietaryOptions = [
        'vegetarian',
        'vegan',
        'gluten-free',
        'dairy-free',
        'nut-free',
        'seafood',
        'halal',
        'kosher'
    ];
    
    const filteredItems = menuItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const paginatedItems = filteredItems.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleAddItem = () => {
        const newItem = {
            ...newMenuItem,
            id: menuItems.length + 1,
            price: parseFloat(newMenuItem.price)
        };
        setMenuItems([...menuItems, newItem]);
        setView('list');
        resetForm();
    };

    const handleEditItem = (item) => {
        setSelectedItem(item);
        setNewMenuItem(item);
        setView('edit');
    };

    const handleUpdateItem = () => {
        const updatedItems = menuItems.map(item =>
            item.id === selectedItem.id ? { ...newMenuItem, id: item.id } : item
        );
        setMenuItems(updatedItems);
        setView('list');
        resetForm();
    };

    const handleDeleteItem = () => {
        const updatedItems = menuItems.filter(item => item.id !== selectedItem.id);
        setMenuItems(updatedItems);
        setShowDeleteModal(false);
        setSelectedItem(null);
    };

    const handleTogglePopular = (itemId) => {
        const updatedItems = menuItems.map(item =>
            item.id === itemId ? { ...item, popular: !item.popular } : item
        );
        setMenuItems(updatedItems);
    };

    const handleToggleStatus = (itemId) => {
        const updatedItems = menuItems.map(item =>
            item.id === itemId ? { ...item, status: item.status === 'active' ? 'inactive' : 'active' } : item
        );
        setMenuItems(updatedItems);
    };

    const resetForm = () => {
        setNewMenuItem({
            name: '',
            description: '',
            price: '',
            category: 'breakfast',
            image: '',
            popular: false,
            dietary: [],
            calories: '',
            status: 'active'
        });
        setSelectedItem(null);
    };

    const handleDietaryChange = (option) => {
        const updatedDietary = newMenuItem.dietary.includes(option)
            ? newMenuItem.dietary.filter(item => item !== option)
            : [...newMenuItem.dietary, option];
        setNewMenuItem({ ...newMenuItem, dietary: updatedDietary });
    };

    return (
        <div className="rm-container">
            <div className="rm-header">
                <div className="rm-title">
                    <h1><FaUtensils /> Restaurant Management</h1>
                </div>
                <div className="rm-actions">
                    {view === 'list' && (
                        <button 
                            className="rm-btn-primary"
                            onClick={() => setView('add')}
                        >
                            <FaPlus /> Add New Item
                        </button>
                    )}
                    {view !== 'list' && (
                        <button 
                            className="rm-btn-secondary"
                            onClick={() => {
                                setView('list');
                                resetForm();
                            }}
                        >
                            <FaTimes /> Cancel
                        </button>
                    )}
                </div>
            </div>

            {view === 'list' && (
                <>
                    <div className="rm-filters">
                        <div className="rm-search-box">
                            <FaSearch />
                            <input
                                type="text"
                                placeholder="Search menu items..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="rm-filter-group">
                            <FaFilter />
                            <select 
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="rm-table-wrapper">
                        <table className="rm-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Popular</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedItems.map(item => (
                                    <tr key={item.id}>
                                        <td>#{item.id}</td>
                                        <td>
                                            <img 
                                                src={item.image} 
                                                alt={item.name} 
                                                className="rm-item-image"
                                            />
                                        </td>
                                        <td className="rm-item-name">
                                            <strong>{item.name}</strong>
                                            <small>{item.description.substring(0, 50)}...</small>
                                        </td>
                                        <td>
                                            <span className={`rm-category-badge rm-cat-${item.category}`}>
                                                {item.category}
                                            </span>
                                        </td>
                                        <td>${item.price}</td>
                                        <td>
                                            <label className="rm-toggle">
                                                <input 
                                                    type="checkbox"
                                                    checked={item.popular}
                                                    onChange={() => handleTogglePopular(item.id)}
                                                />
                                                <span className="rm-toggle-slider"></span>
                                            </label>
                                        </td>
                                        <td>
                                            <span className={`rm-status-badge rm-status-${item.status}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="rm-action-buttons">
                                                <button 
                                                    className="rm-action-btn edit"
                                                    onClick={() => handleEditItem(item)}
                                                    title="Edit"
                                                >
                                                    <FaEdit />
                                                </button>
                                                <button 
                                                    className="rm-action-btn delete"
                                                    onClick={() => {
                                                        setSelectedItem(item);
                                                        setShowDeleteModal(true);
                                                    }}
                                                    title="Delete"
                                                >
                                                    <FaTrash />
                                                </button>
                                                <button 
                                                    className="rm-action-btn status"
                                                    onClick={() => handleToggleStatus(item.id)}
                                                    title="Toggle Status"
                                                >
                                                    {item.status === 'active' ? '🟢' : '🔴'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="rm-pagination">
                        <button 
                            className="rm-page-btn"
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                        >
                            <FaChevronLeft />
                        </button>
                        <span className="rm-page-info">Page {currentPage} of {totalPages}</span>
                        <button 
                            className="rm-page-btn"
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                        >
                            <FaChevronRight />
                        </button>
                    </div>
                </>
            )}

            {(view === 'add' || view === 'edit') && (
                <div className="rm-form">
                    <h2>{view === 'add' ? 'Add New Menu Item' : 'Edit Menu Item'}</h2>
                    
                    <div className="rm-form-grid">
                        <div className="rm-form-group">
                            <label>Item Name *</label>
                            <input
                                type="text"
                                value={newMenuItem.name}
                                onChange={(e) => setNewMenuItem({...newMenuItem, name: e.target.value})}
                                placeholder="Enter item name"
                                required
                            />
                        </div>

                        <div className="rm-form-group">
                            <label>Category *</label>
                            <select
                                value={newMenuItem.category}
                                onChange={(e) => setNewMenuItem({...newMenuItem, category: e.target.value})}
                            >
                                {categories.filter(c => c.id !== 'all').map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="rm-form-group">
                            <label>Price ($) *</label>
                            <input
                                type="number"
                                step="0.01"
                                value={newMenuItem.price}
                                onChange={(e) => setNewMenuItem({...newMenuItem, price: e.target.value})}
                                placeholder="0.00"
                                required
                            />
                        </div>

                        <div className="rm-form-group">
                            <label>Calories</label>
                            <input
                                type="text"
                                value={newMenuItem.calories}
                                onChange={(e) => setNewMenuItem({...newMenuItem, calories: e.target.value})}
                                placeholder="e.g., 450 kcal"
                            />
                        </div>

                        <div className="rm-form-group full-width">
                            <label>Description *</label>
                            <textarea
                                value={newMenuItem.description}
                                onChange={(e) => setNewMenuItem({...newMenuItem, description: e.target.value})}
                                placeholder="Enter item description"
                                rows="3"
                                required
                            />
                        </div>

                        <div className="rm-form-group full-width">
                            <label>Image URL</label>
                            <div className="rm-image-upload">
                                <input
                                    type="text"
                                    value={newMenuItem.image}
                                    onChange={(e) => setNewMenuItem({...newMenuItem, image: e.target.value})}
                                    placeholder="Enter image URL"
                                />
                                {newMenuItem.image && (
                                    <img src={newMenuItem.image} alt="Preview" className="rm-image-preview" />
                                )}
                            </div>
                        </div>

                        <div className="rm-form-group full-width">
                            <label>Dietary Options</label>
                            <div className="rm-dietary-options">
                                {dietaryOptions.map(option => (
                                    <label key={option} className="rm-checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={newMenuItem.dietary.includes(option)}
                                            onChange={() => handleDietaryChange(option)}
                                        />
                                        {option}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="rm-form-group">
                            <label className="rm-checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={newMenuItem.popular}
                                    onChange={(e) => setNewMenuItem({...newMenuItem, popular: e.target.checked})}
                                />
                                Mark as Popular
                            </label>
                        </div>

                        <div className="rm-form-group">
                            <label>Status</label>
                            <select
                                value={newMenuItem.status}
                                onChange={(e) => setNewMenuItem({...newMenuItem, status: e.target.value})}
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div className="rm-form-actions">
                        <button 
                            className="rm-btn-primary"
                            onClick={view === 'add' ? handleAddItem : handleUpdateItem}
                        >
                            <FaSave /> {view === 'add' ? 'Add Item' : 'Update Item'}
                        </button>
                        <button 
                            className="rm-btn-secondary"
                            onClick={() => {
                                setView('list');
                                resetForm();
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="rm-modal-overlay">
                    <div className="rm-modal">
                        <FaExclamationTriangle className="rm-modal-icon warning" />
                        <h3>Confirm Delete</h3>
                        <p>Are you sure you want to delete "{selectedItem?.name}"? This action cannot be undone.</p>
                        <div className="rm-modal-actions">
                            <button 
                                className="rm-btn-danger"
                                onClick={handleDeleteItem}
                            >
                                Delete
                            </button>
                            <button 
                                className="rm-btn-secondary"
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

export default RestaurantManagement;