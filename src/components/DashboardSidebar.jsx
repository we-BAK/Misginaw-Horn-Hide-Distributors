// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import "./DashboardSidebar.css";

// const DashboardSidebar = ({
//   isOpen,
//   onToggle,
//   onSectionChange,
//   currentSection,
// }) => {
//   const location = useLocation();

//   const menuItems = [
//     {
//       id: "dashboard",
//       label: "Dashboard",
//       icon: "📊",
//       section: "Dashboard",
//     },
//     {
//       id: "inventory",
//       label: "Inventory",
//       icon: "📦",
//       section: "Inventory",
//     },
//     {
//       id: "products",
//       label: "Products",
//       icon: "🐂",
//       section: "Products",
//     },
//     {
//       id: "reports",
//       label: "Reports",
//       icon: "📈",
//       section: "Reports",
//     },
//     {
//       id: "analytics",
//       label: "Analytics",
//       icon: "📊",
//       section: "Analytics",
//     },
//     {
//       id: "settings",
//       label: "Settings",
//       icon: "⚙️",
//       section: "Settings",
//     },
//   ];

//   return (
//     <div className={`dashboard-sidebar ${isOpen ? "open" : "closed"}`}>
//       <div className="sidebar-header">
//         <div className="sidebar-logo">
//           <span className="logo-icon">🐂</span>
//           {isOpen && <span className="logo-text">Bull Materials</span>}
//         </div>
//         <button className="sidebar-toggle" onClick={onToggle}>
//           {isOpen ? "←" : "→"}
//         </button>
//       </div>

//       <nav className="sidebar-nav">
//         <ul className="nav-menu">
//           {menuItems.map((item) => (
//             <li key={item.id} className="nav-item">
//               <button
//                 onClick={() => onSectionChange(item.section)}
//                 className={`nav-link ${
//                   currentSection === item.section ? "active" : ""
//                 }`}
//               >
//                 <span className="nav-icon">{item.icon}</span>
//                 {isOpen && <span className="nav-label">{item.label}</span>}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>

//       <div className="sidebar-footer">
//         <div className="user-info">
//           <div className="user-avatar">👤</div>
//           {isOpen && (
//             <div className="user-details">
//               <div className="user-name">General Manager</div>
//               <div className="user-role">Admin</div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardSidebar;

import React from "react";
import "./DashboardSidebar.css";

const DashboardSidebar = ({
  isOpen,
  onToggle,
  onSectionChange,
  currentSection,
}) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊", section: "Dashboard" },
    { id: "inventory", label: "Inventory", icon: "📦", section: "Inventory" },
    { id: "products", label: "Products", icon: "🐂", section: "Products" },
    { id: "reports", label: "Reports", icon: "📈", section: "Reports" },
    { id: "analytics", label: "Analytics", icon: "📊", section: "Analytics" },
    { id: "settings", label: "Settings", icon: "⚙️", section: "Settings" },
    // {
    //   id: "site-manager",
    //   label: "Site Manager",
    //   icon: "🏢",
    //   section: "Site Manager",
    // },
  ];

  return (
    <div className={`dashboard-sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">🐂</span>
          {isOpen && <span className="logo-text">Bull Materials</span>}
        </div>
        <button className="sidebar-toggle" onClick={onToggle}>
          {isOpen ? "←" : "→"}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-menu">
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                onClick={() => onSectionChange(item.section)}
                className={`nav-link ${
                  currentSection === item.section ? "active" : ""
                }`}
              >
                <span className="nav-icon">{item.icon}</span>
                {isOpen && <span className="nav-label">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">👤</div>
          {isOpen && (
            <div className="user-details">
              <div className="user-name">General Manager</div>
              <div className="user-role">Admin</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardSidebar;
