// src/routes/index.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AddBatch from '../Pages-afterlogin/Addbatches';
// import Inventory from '../pages/Inventory';
// import Sales from '../pages/Sales';
 import Home from '../pages/Home';

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-batch" element={<AddBatch />} />
        {/* <Route path="/inventory" element={<Inventory />} />
        <Route path="/sales" element={<Sales />} /> */}
      </Routes>
    </Router>
  );
}
