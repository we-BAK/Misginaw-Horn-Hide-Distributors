// import React, { useState } from "react";
// import "./DashboardHeader.css";

// const DashboardHeader = ({
//   onToggleSidebar,
//   isSidebarOpen,
//   currentSection,
// }) => {
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [showUserMenu, setShowUserMenu] = useState(false);

//   const notifications = [
//     {
//       id: 1,
//       message: "New inventory items added",
//       time: "2 min ago",
//       type: "info",
//     },
//     {
//       id: 2,
//       message: "Low stock alert for Bull Hide A-Grade",
//       time: "1 hour ago",
//       type: "warning",
//     },
//     {
//       id: 3,
//       message: "Monthly report generated",
//       time: "3 hours ago",
//       type: "success",
//     },
//   ];

//   return (
//     <header
//       className={`dashboard-header ${
//         isSidebarOpen ? "sidebar-open" : "sidebar-closed"
//       }`}
//     >
//       <div className="header-left">
//         <button className="sidebar-toggle-btn" onClick={onToggleSidebar}>
//           ☰
//         </button>
//         <div className="breadcrumb">
//           <span className="breadcrumb-item">Dashboard</span>
//           <span className="breadcrumb-separator">/</span>
//           <span className="breadcrumb-current">{currentSection}</span>
//         </div>
//       </div>

//       <div className="header-center">
//         <div className="search-bar">
//           <input
//             type="text"
//             placeholder="Search products, inventory..."
//             className="search-input"
//           />
//           <button className="search-btn">🔍</button>
//         </div>
//       </div>

//       <div className="header-right">
//         <div className="header-actions">
//           {/* Notifications */}
//           <div className="notification-dropdown">
//             <button
//               className="notification-btn"
//               onClick={() => setShowNotifications(!showNotifications)}
//             >
//               🔔
//               <span className="notification-badge">3</span>
//             </button>

//             {showNotifications && (
//               <div className="notification-menu">
//                 <div className="notification-header">
//                   <h4>Notifications</h4>
//                   <button
//                     className="close-btn"
//                     onClick={() => setShowNotifications(false)}
//                   >
//                     ✕
//                   </button>
//                 </div>
//                 <div className="notification-list">
//                   {notifications.map((notification) => (
//                     <div
//                       key={notification.id}
//                       className={`notification-item ${notification.type}`}
//                     >
//                       <div className="notification-content">
//                         <p className="notification-message">
//                           {notification.message}
//                         </p>
//                         <span className="notification-time">
//                           {notification.time}
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="notification-footer">
//                   <button className="view-all-btn">View All</button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* User Menu */}
//           <div className="user-dropdown">
//             <button
//               className="user-btn"
//               onClick={() => setShowUserMenu(!showUserMenu)}
//             >
//               <div className="user-avatar">👤</div>
//               <div className="user-info">
//                 <span className="user-name">General Manager</span>
//                 <span className="user-role">Admin</span>
//               </div>
//               <span className="dropdown-arrow">▼</span>
//             </button>

//             {showUserMenu && (
//               <div className="user-menu">
//                 <div className="user-menu-header">
//                   <div className="user-avatar-large">👤</div>
//                   <div className="user-details">
//                     <h4>General Manager</h4>
//                     <p>admin@bullmaterials.com</p>
//                   </div>
//                 </div>
//                 <div className="user-menu-items">
//                   <a href="#" className="menu-item">
//                     Profile Settings
//                   </a>
//                   <a href="#" className="menu-item">
//                     Account Settings
//                   </a>
//                   <a href="#" className="menu-item">
//                     Help & Support
//                   </a>
//                   <hr className="menu-divider" />
//                   <a href="#" className="menu-item logout">
//                     Logout
//                   </a>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default DashboardHeader;

import React, { useState } from "react";
import "./DashboardHeader.css";

const DashboardHeader = ({
  onToggleSidebar,
  isSidebarOpen,
  currentSection,
  onNavigateToSite,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const notifications = [
    {
      id: 1,
      message: "New inventory items added",
      time: "2 min ago",
      type: "info",
    },
    {
      id: 2,
      message: "Low stock alert for Bull Hide A-Grade",
      time: "1 hour ago",
      type: "warning",
    },
    {
      id: 3,
      message: "Monthly report generated",
      time: "3 hours ago",
      type: "success",
    },
  ];

  return (
    <header
      className={`dashboard-header ${
        isSidebarOpen ? "sidebar-open" : "sidebar-closed"
      }`}
    >
      <div className="header-left">
        <button className="sidebar-toggle-btn" onClick={onToggleSidebar}>
          ☰
        </button>
        <div className="breadcrumb">
          <span className="breadcrumb-item">Dashboard</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{currentSection}</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products, inventory..."
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>
      </div>

      <div className="header-right">
        <div className="header-actions">
          {/* Notifications */}
          <div className="notification-dropdown">
            <button
              className="notification-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              🔔 <span className="notification-badge">3</span>
            </button>
            {showNotifications && (
              <div className="notification-menu">
                <div className="notification-header">
                  <h4>Notifications</h4>
                  <button
                    className="close-btn"
                    onClick={() => setShowNotifications(false)}
                  >
                    ✕
                  </button>
                </div>
                <div className="notification-list">
                  {notifications.map((n) => (
                    <div key={n.id} className={`notification-item ${n.type}`}>
                      <div className="notification-content">
                        <p className="notification-message">{n.message}</p>
                        <span className="notification-time">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="notification-footer">
                  <button className="view-all-btn">View All</button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="user-dropdown">
            <button
              className="user-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div className="user-avatar">👤</div>
              <div className="user-info">
                <span className="user-name">General Manager</span>
                <span className="user-role">Admin</span>
              </div>
              <span className="dropdown-arrow">▼</span>
            </button>

            {showUserMenu && (
              <div className="user-menu">
                <div className="user-menu-header">
                  <div className="user-avatar-large">👤</div>
                  <div className="user-details">
                    <h4>General Manager</h4>
                    <p>admin@bullmaterials.com</p>
                  </div>
                </div>
                <div className="user-menu-items">
                  <button
                    className="menu-item"
                    onClick={() => {
                      onNavigateToSite();
                      setShowUserMenu(false);
                    }}
                  >
                    Switch to Site Manager
                  </button>
                  <a href="#" className="menu-item">
                    Profile Settings
                  </a>
                  <a href="#" className="menu-item">
                    Account Settings
                  </a>
                  <a href="#" className="menu-item">
                    Help & Support
                  </a>
                  <hr className="menu-divider" />
                  <a href="#" className="menu-item logout">
                    Logout
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
