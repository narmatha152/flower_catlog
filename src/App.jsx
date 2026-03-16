import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Catalog from './catlogpage/catlog';
import AdminLogin from './Admin/login';
import Dashboard from './Dashboard/dashboard';
import AddDesign from './Dashboard/AddDesign';
import './index.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-design" element={<AddDesign />} />
        <Route path="/edit-design/:id" element={<AddDesign />} />
      </Routes>
    </Router>
  );
}

export default App;
