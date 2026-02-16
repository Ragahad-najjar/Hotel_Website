// App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/NavBar/NavBar';
import Footer from './Components/Footer/Footer';
import HomePage from './Pages/HomePage/HomPage';
import RoomsPage from './Pages/RoomsPage/RoomsPage';
import RoomDetails from './Pages/RoomsDetails/RoomsDetails';
import BookingPage from './Pages/BookingPage/BookingPage';
import MyBookings from './Pages/MyBookings/MyBookings';
import AdminDashboard from './Pages/AdminDashboard/AdminDashboard';
import RoomManagement from './Pages/RoomManagement/RoomManagement';
import AdminUsers from './Pages/AdminUsers/AdminUsers';
import RestaurantPage from './Pages/RestaurantPage/RestaurantPage';
import RestaurantManagementPage from './Pages/RestaurantManagementPage/RestaurantManagement';
import ServicesManagementPage from './Pages/ServicesManagementPage/ServicesManagement';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        {/* الصفحات العامة */}
        <Route path='/' element={<HomePage/>}/>
        <Route path='/rooms' element={<RoomsPage/>}/>
        <Route path='/room/:id' element={<RoomDetails/>}/>
        <Route path='/booking' element={<BookingPage/>}/>
        <Route path='/my-bookings' element={<MyBookings/>}/>
        <Route path='/restaurant' element={<RestaurantPage/>}/>
        
        {/* صفحات الإدارة */}
        <Route path='/admin' element={<AdminDashboard/>}/>
        <Route path='/admin/room' element={<RoomManagement/>}/>
        <Route path='/admin/users' element={<AdminUsers/>}/>
        <Route path='/admin/restaurant' element={<RestaurantManagementPage />}/>
        <Route path='/admin/services' element={<ServicesManagementPage/>}/>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
