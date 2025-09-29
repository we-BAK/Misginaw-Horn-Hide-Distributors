// // export default function EditReportModal({ report, onClose, onSave }) {
// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
// //       <div className="bg-white p-6 rounded shadow-lg w-1/3">
// //         <h2 className="text-lg font-bold mb-4">Edit Report</h2>
// //         <input
// //           type="text"
// //           value={report.name}
// //           onChange={(e) => onSave({ ...report, name: e.target.value })}
// //           className="border p-2 w-full mb-2"
// //           placeholder="Name"
// //         />
// //         <input
// //           type="text"
// //           value={report.product}
// //           onChange={(e) => onSave({ ...report, product: e.target.value })}
// //           className="border p-2 w-full mb-2"
// //           placeholder="Product"
// //         />
// //         <input
// //           type="number"
// //           value={report.quantity}
// //           onChange={(e) => onSave({ ...report, quantity: e.target.value })}
// //           className="border p-2 w-full mb-2"
// //           placeholder="Quantity"
// //         />
// //         <input
// //           type="number"
// //           value={report.birr}
// //           onChange={(e) => onSave({ ...report, birr: e.target.value })}
// //           className="border p-2 w-full mb-2"
// //           placeholder="Birr"
// //         />

// //         <div className="flex justify-end">
// //           <button
// //             onClick={onClose}
// //             className="px-3 py-1 bg-gray-400 text-white rounded mr-2"
// //           >
// //             Cancel
// //           </button>
// //           <button
// //             onClick={() => onClose(true)}
// //             className="px-3 py-1 bg-green-500 text-white rounded"
// //           >
// //             Save
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import { useState } from "react";
// import { reportsData } from "../Data/reportsData";
// import ReportTable from "../components/ReportTable";
// import EditReportModal from "../components/EditReportModal";
// import DashboardSidebar from "../components/DashboardSidebar";
// import DashboardHeader from "../components/DashboardHeader";
// import "../styles/GeneralManagerPage.css";

// export default function GeneralManagerPage() {
//   const [reports, setReports] = useState(reportsData);
//   const [filter, setFilter] = useState("monthly");
//   const [editingReport, setEditingReport] = useState(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [showReports, setShowReports] = useState(false);
//   const [currentSection, setCurrentSection] = useState("Dashboard");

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

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   const handleSectionChange = (section) => {
//     setCurrentSection(section);
//     if (section === "Reports") {
//       setShowReports(true);
//     } else {
//       setShowReports(false);
//     }
//   };

//   return (
//     <div className="dashboard-layout">
//       {/* Sidebar */}
//       <DashboardSidebar
//         isOpen={isSidebarOpen}
//         onToggle={toggleSidebar}
//         onSectionChange={handleSectionChange}
//         currentSection={currentSection}
//       />

//       {/* Header */}
//       <DashboardHeader
//         onToggleSidebar={toggleSidebar}
//         isSidebarOpen={isSidebarOpen}
//         currentSection={currentSection}
//       />

//       {/* Main Content */}
//       <main
//         className={`main-content ${
//           isSidebarOpen ? "sidebar-open" : "sidebar-closed"
//         }`}
//       >
//         <div className="dashboard-container">
//           {!showReports ? (
//             <>
//               {/* Dashboard Welcome */}
//               <div className="dashboard-welcome"></div>

//               {/* Stats Section */}
//               <div className="dashboard-stats">
//                 <div className="stat-card">
//                   <h3>248</h3>
//                   <p className="positive">+12% from last month</p>
//                 </div>
//                 <div className="stat-card">
//                   <h3>89</h3>
//                   <p className="positive">+8% from last month</p>
//                 </div>
//                 <div className="stat-card">
//                   <h3>12</h3>
//                   <p className="negative">-3% from last month</p>
//                 </div>
//               </div>

//               {/* Activity Section */}
//               <div className="dashboard-content">
//                 <div className="activity-section">
//                   <div className="section-header">Recent Activity</div>
//                   <div className="activity-item">
//                     <div className="activity-title">New product registered</div>
//                     <div className="activity-desc">
//                       Premium Bull Hide A-Grade
//                     </div>
//                   </div>
//                   <div className="activity-item">
//                     <div className="activity-title">Stock updated</div>
//                     <div className="activity-desc">Standard Bull Horn Set</div>
//                   </div>
//                   <div className="activity-item">
//                     <div className="activity-title">Price changed</div>
//                     <div className="activity-desc">Economy Bull Skin</div>
//                   </div>
//                 </div>

//                 {/* Metrics Section */}
//                 <div className="metrics-section">
//                   <div className="section-header">Metrics</div>
//                   <div className="metrics-grid">
//                     <div className="metric-item">
//                       <span>Premium Grade</span>
//                       <div>
//                         <div className="metric-value">$45,231</div>
//                         <span className="metric-change positive">+23%</span>
//                       </div>
//                     </div>
//                     <div className="metric-item">
//                       <span>Sales</span>
//                       <div>
//                         <div className="metric-value">89</div>
//                         <span className="metric-change positive">+8%</span>
//                       </div>
//                     </div>
//                     <div className="metric-item">
//                       <span>Low Stock Items</span>
//                       <div>
//                         <div className="metric-value">12</div>
//                         <span className="metric-change negative">-3%</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Quick Actions */}
//               <div className="quick-actions">
//                 <h3>Quick Actions</h3>
//                 <div className="action-buttons">
//                   <button className="action-button">Add Product</button>
//                   <button className="action-button">View Analytics</button>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div className="reports-section">
//               <div className="reports-header">
//                 <h1>General Manager Reports</h1>
//                 <button
//                   className="back-to-dashboard-btn"
//                   onClick={() => handleSectionChange("Dashboard")}
//                 >
//                   ← Back to Dashboard
//                 </button>
//               </div>

//               {/* Filter */}
//               <div className="filter-section">
//                 <label htmlFor="report-filter">Filter Reports:</label>
//                 <select
//                   id="report-filter"
//                   value={filter}
//                   onChange={(e) => setFilter(e.target.value)}
//                   className="filter-select"
//                 >
//                   <option value="weekly">Weekly</option>
//                   <option value="monthly">Monthly</option>
//                   <option value="yearly">Yearly</option>
//                 </select>
//               </div>

//               {/* Table */}
//               <ReportTable
//                 reports={reports}
//                 onEdit={(report) => setEditingReport(report)}
//                 onDelete={handleDelete}
//               />

//               {/* Modal */}
//               {editingReport && (
//                 <EditReportModal
//                   report={editingReport}
//                   onSave={handleSave}
//                   onClose={handleClose}
//                 />
//               )}
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }

export default function EditReportModal({ report, onClose, onSave }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-lg w-1/3">
        <h2 className="text-lg font-bold mb-4">Edit Report</h2>
        <input
          type="text"
          value={report.name}
          onChange={(e) => onSave({ ...report, name: e.target.value })}
          className="border p-2 w-full mb-2"
          placeholder="Name"
        />
        <input
          type="text"
          value={report.product}
          onChange={(e) => onSave({ ...report, product: e.target.value })}
          className="border p-2 w-full mb-2"
          placeholder="Product"
        />
        <input
          type="number"
          value={report.quantity}
          onChange={(e) => onSave({ ...report, quantity: e.target.value })}
          className="border p-2 w-full mb-2"
          placeholder="Quantity"
        />
        <input
          type="number"
          value={report.birr}
          onChange={(e) => onSave({ ...report, birr: e.target.value })}
          className="border p-2 w-full mb-2"
          placeholder="Birr"
        />

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-400 text-white rounded mr-2"
          >
            Cancel
          </button>
          <button
            onClick={() => onClose(true)}
            className="px-3 py-1 bg-green-500 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

