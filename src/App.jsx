import { useState } from 'react'
// import Header from "./components/Header";
// import Hero from "./components/Hero";
// import Stats from "./components/Stats";
// import Footer from "./components/Footer";
import './App.css'
// import Sidebar from "./components/common/Sidebar/Sidebar"; 

// import Sidebar from "./components/common/Sidebar/Sidebar";
// import Overview from "./pages/Overview/Overview";
// import Tables from "./pages/Tables/Tables";
// import Products from "./Pages/Products/Products";
// import Inventory from "./pages/Inventory/Inventory";
// import Header from "./components/common/Header/Header";
// import Analytics from "./pages/Analytics/Analytics";

// import Overview from "./pages/Overview/Overview";
// import Tables from "./pages/../Pages/Tables/Tables";
import { Routes, Route } from "react-router-dom";
import Landing from './Landing';
import LoginPage from './Pages/LoginPage';
import GeneralManagerPage from './Pages/GeneralManagerPage';
import SiteManagerPage from './Pages/SiteManagerPage';
import ProductsPage from './Pages/ProductsPage';
import SalesPage from './Pages/SalesPage';
import MessagesPage from './Pages/MessagesPage';

function App() {
 
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/manager" element={<GeneralManagerPage />} />
        <Route path="/site" element={<SiteManagerPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/messages" element={<MessagesPage />} />
      </Routes>
    </>
  );
}

export default App
