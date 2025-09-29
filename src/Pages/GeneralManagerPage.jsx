// import { useState } from "react";
// import { reportsData } from "../Data/reportsData";
// import ReportTable from "../components/ReportTable";
// import EditReportModal from "../components/EditReportModal";

// export default function GeneralManagerPage() {
//   const [reports, setReports] = useState(reportsData);
//   const [filter, setFilter] = useState("monthly");
//   const [editingReport, setEditingReport] = useState(null);

//   const handleDelete = (id) => {
//     setReports(reports.filter((r) => r.id !== id));
//   };

//   const handleSave = (updated) => {
//     setEditingReport(updated);
//   };

//   const handleClose = (save) => {
//     if (save && editingReport) {
//       setReports(
//         reports.map((r) => (r.id === editingReport.id ? editingReport : r))
//       );
//     }
//     setEditingReport(null);
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-4">General Manager Reports</h1>

//       {/* Filter */}
//       <div className="mb-4">
//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//           className="border p-2 rounded"
//         >
//           <option value="weekly">Weekly</option>
//           <option value="monthly">Monthly</option>
//         </select>
//       </div>

//       {/* Table */}
//       <ReportTable
//         reports={reports}
//         onEdit={(report) => setEditingReport(report)}
//         onDelete={handleDelete}
//       />

//       {/* Modal */}
//       {editingReport && (
//         <EditReportModal
//           report={editingReport}
//           onSave={handleSave}
//           onClose={handleClose}
//         />
//       )}
//     </div>
//   );
// }

// GeneralManagerPage.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { reportsData, reportsStats } from "../Data/reportsData";
import { inventoryStats } from "../Data/inventoryData";
import { productStats } from "../Data/productsData";
import ReportTable from "../components/ReportTable";
import EditReportModal from "../components/EditReportModal";
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardHeader from "../components/DashboardHeader";
import InventoryOverview from "../components/InventoryOverview";
import ProductsOverview from "../components/ProductsOverview";
import ReportsOverview from "../components/ReportsOverview";
import "./GeneralManagerPage.css"; // Import the CSS

export default function GeneralManagerPage() {
  const [reports, setReports] = useState(reportsData);
  const [filter, setFilter] = useState("monthly");
  const [editingReport, setEditingReport] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showReports, setShowReports] = useState(false);
  const [currentSection, setCurrentSection] = useState("Dashboard");
  const navigate = useNavigate();

  const handleDelete = (id) => {
    setReports(reports.filter((r) => r.id !== id));
  };

  const handleSave = (updated) => {
    setEditingReport(updated);
  };

  const handleClose = (save) => {
    if (save && editingReport) {
      setReports(
        reports.map((r) => (r.id === editingReport.id ? editingReport : r))
      );
    }
    setEditingReport(null);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSectionChange = (section) => {
    setCurrentSection(section);
    if (section === "Reports") {
      setShowReports(true);
    } else if (section === "Site Manager") {
      navigate("/site-manager");
    } else {
      setShowReports(false);
    }
  };

  return (
    <div className="general-dashboard-layout">
      {/* Sidebar */}
      <DashboardSidebar
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        onSectionChange={handleSectionChange}
        currentSection={currentSection}
      />

      {/* Header */}
      <DashboardHeader
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        currentSection={currentSection}
        onNavigateToSite={() => navigate("/site-manager")}
      />

      {/* Main Content */}
      <main
        className={`general-main-content ${
          isSidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="general-dashboard-container">
          {!showReports ? (
            <div className="dashboard-welcome">
              <div className="welcome-header">
                <h1>Welcome, General Manager</h1>
                <p>
                  Manage your premium materials business with strategic
                  oversight and comprehensive analytics.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">📦</div>
                  <div className="stat-content">
                    <h3>{inventoryStats.totalItems}</h3>
                    <p>Inventory Items</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🐂</div>
                  <div className="stat-content">
                    <h3>{productStats.totalProducts}</h3>
                    <p>Total Products</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📈</div>
                  <div className="stat-content">
                    <h3>{reportsStats.totalReports}</h3>
                    <p>Active Reports</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-content">
                    <h3>${inventoryStats.totalValue.toLocaleString()}</h3>
                    <p>Total Value</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions-section">
                <h2>Quick Actions</h2>
                <div className="action-cards">
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Reports")}
                  >
                    <div className="action-icon">📈</div>
                    <h3>View Reports</h3>
                    <p>Access detailed business reports</p>
                  </button>
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Analytics")}
                  >
                    <div className="action-icon">📊</div>
                    <h3>Analytics</h3>
                    <p>Review performance metrics</p>
                  </button>
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Inventory")}
                  >
                    <div className="action-icon">📦</div>
                    <h3>Inventory</h3>
                    <p>Manage stock levels</p>
                  </button>
                  <button
                    className="action-card"
                    onClick={() => handleSectionChange("Products")}
                  >
                    <div className="action-icon">🐂</div>
                    <h3>Products</h3>
                    <p>Oversee product catalog</p>
                  </button>
                </div>
              </div>

              {/* Data Overview Sections */}
              <div className="data-overview-grid">
                <InventoryOverview />
                <ProductsOverview />
                <ReportsOverview />
              </div>
            </div>
          ) : (
            /* Reports Section */
            <div className="section-container">
              <div className="section-header">
                <h1>General Manager Reports</h1>
                <button
                  className="back-to-dashboard-btn"
                  onClick={() => handleSectionChange("Dashboard")}
                >
                  ← Back to Dashboard
                </button>
              </div>

              {/* Filter */}
              <div className="filter-section">
                <label htmlFor="report-filter">Filter Reports:</label>
                <select
                  id="report-filter"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="monthly">Yearly</option>
                </select>
              </div>

              {/* Table */}
              <ReportTable
                reports={reports}
                onEdit={(report) => setEditingReport(report)}
                onDelete={handleDelete}
              />

              {/* Modal */}
              {editingReport && (
                <EditReportModal
                  report={editingReport}
                  onSave={handleSave}
                  onClose={handleClose}
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
