import React, { useState } from "react";
import "./SiteSidebar.css";

const SiteSidebar = ({ isOpen, onToggle, onSectionChange, currentSection }) => {
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "🏠",
      section: "Dashboard",
    },
    {
      id: "register-product",
      label: "Register Product",
      icon: "📝",
      section: "Register Product",
    },
    {
      id: "inventory",
      label: "Inventory",
      icon: "📦",
      section: "Inventory",
    },
    {
      id: "sales",
      label: "Sales",
      icon: "💰",
      section: "Sales",
    },
    {
      id: "messages",
      label: "Messages",
      icon: "💬",
      section: "Messages",
    },
  ];

  return (
    <div className={`site-sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">🐂</span>
          {isOpen && <span className="logo-text">Site Manager</span>}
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
              <div className="user-name">Site Manager</div>
              <div className="user-role">Manager</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SiteSidebar;
