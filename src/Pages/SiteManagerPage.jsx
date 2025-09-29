import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SiteSidebar from "../components/SiteSidebar";
import SiteHeader from "../components/SiteHeader";
import ProductForm from "../components/products/ProductForm";
import SalesForm from "../components/sales/SalesForm";
import ProductTable from "../components/ProductTable";
import MessageForm from "../components/messages/MessageForm";
import SalesOverview from "../components/SalesOverview";
import { productStats } from "../Data/productsData";
import { inventoryStats } from "../Data/inventoryData";
import { salesStats } from "../Data/salesData";
import "./SiteManagerPage.css";

export default function SiteManagerPage() {
  const [currentSection, setCurrentSection] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSectionChange = (section) => {
    setCurrentSection(section);
    if (section === "General Manager") {
      navigate("/manager");
    }
  };

  const handleNavigateToGeneral = () => {
    navigate("/manager");
  };

  return (
    <div className="site-dashboard-layout">
      {/* Sidebar */}
      <SiteSidebar
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        onSectionChange={handleSectionChange}
        currentSection={currentSection}
      />

      {/* Header */}
      <SiteHeader
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        currentSection={currentSection}
        onNavigateToGeneral={handleNavigateToGeneral}
      />

      {/* Main Content */}
      <main
        className={`site-main-content ${
          isSidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="site-dashboard-container">
          {currentSection === "Dashboard" && (
            <div className="dashboard-welcome">
              <div className="welcome-header">
                <h1>Welcome, Site Manager</h1>
                <p>
                  Manage product registrations, sales, and reports with ease.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">📝</div>
                  <div className="stat-content">
                    <h3>{productStats.totalProducts}</h3>
                    <p>Products Registered</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📦</div>
                  <div className="stat-content">
                    <h3>{inventoryStats.totalStock}</h3>
                    <p>Items in Inventory</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-content">
                    <h3>{salesStats.totalSales}</h3>
                    <p>Sales This Month</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💬</div>
                  <div className="stat-content">
                    <h3>{salesStats.totalRevenue}</h3>
                    <p>Total Revenue</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions-section">
                <h2>Quick Actions</h2>
                <div className="action-cards">
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Register Product")}
                  >
                    <div className="action-icon">📝</div>
                    <h3>Register Product</h3>
                    <p>Add new products to inventory</p>
                  </button>
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Inventory")}
                  >
                    <div className="action-icon">📦</div>
                    <h3>View Inventory</h3>
                    <p>Manage product stock levels</p>
                  </button>
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Sales")}
                  >
                    <div className="action-icon">💰</div>
                    <h3>Record Sale</h3>
                    <p>Process new sales transactions</p>
                  </button>
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Messages")}
                  >
                    <div className="action-icon">💬</div>
                    <h3>Messages</h3>
                    <p>View and respond to messages</p>
                  </button>
                </div>
              </div>

              {/* Sales Overview */}
              <SalesOverview />
            </div>
          )}

          {currentSection === "Register Product" && (
            <div className="section-container">
              <div className="section-header">
                <h1>Register Product</h1>
                <button
                  className="back-to-dashboard-btn"
                  onClick={() => handleSectionChange("Dashboard")}
                >
                  ← Back to Dashboard
                </button>
              </div>
              <ProductForm />
            </div>
          )}

          {currentSection === "Inventory" && (
            <div className="section-container">
              <div className="section-header">
                <h1>Inventory Management</h1>
                <button
                  className="back-to-dashboard-btn"
                  onClick={() => handleSectionChange("Dashboard")}
                >
                  ← Back to Dashboard
                </button>
              </div>
              <ProductTable />
            </div>
          )}

          {currentSection === "Sales" && (
            <div className="section-container">
              <div className="section-header">
                <h1>Sales Management</h1>
                <button
                  className="back-to-dashboard-btn"
                  onClick={() => handleSectionChange("Dashboard")}
                >
                  ← Back to Dashboard
                </button>
              </div>
              <SalesForm />
            </div>
          )}

          {currentSection === "Messages" && (
            <div className="section-container">
              <div className="section-header">
                <h1>Messages</h1>
                <button
                  className="back-to-dashboard-btn"
                  onClick={() => handleSectionChange("Dashboard")}
                >
                  ← Back to Dashboard
                </button>
              </div>
              <MessageForm />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
