import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CatalogPage from './pages/Catalog';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLayout from './pages/Admin/AdminLayout';
import Overview from './pages/Admin/Overview';
import Inventory from './pages/Admin/Inventory';
import Orders from './pages/Admin/Orders';
import Customers from './pages/Admin/Customers';
import Reports from './pages/Admin/Reports';
import Settings from './pages/Admin/Settings';
import ScrollToTop from './components/ScrollToTop';

import CustomerLayout from './pages/Customer/CustomerLayout';
import MyRentals from './pages/Customer/MyRentals';
import Cart from './pages/Customer/Cart';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Customer Routes */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<CatalogPage isDashboard={true} />} />
          <Route path="catalog" element={<CatalogPage isDashboard={true} />} />
          <Route path="rentals" element={<MyRentals />} />
          <Route path="cart" element={<Cart />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Overview />} />
          <Route path="dashboard" element={<Overview />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
