import React from "react";
import { reportsData, reportsStats } from "../Data/reportsData";
import "./ReportsOverview.css";

const ReportsOverview = () => {
  return (
    <div className="reports-overview">
      <div className="section-header">
        <h2>Reports Overview</h2>
        <div className="stats-summary">
          <div className="stat-item">
            <span className="stat-label">Total Reports</span>
            <span className="stat-value">{reportsStats.totalReports}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Completed</span>
            <span className="stat-value">{reportsStats.completedReports}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Pending</span>
            <span className="stat-value">{reportsStats.pendingReports}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Types</span>
            <span className="stat-value">
              {reportsStats.reportTypes.length}
            </span>
          </div>
        </div>
      </div>

      <div className="reports-grid">
        {reportsData.map((report) => (
          <div key={report.id} className="report-card">
            <div className="report-header">
              <h3 className="report-title">{report.title}</h3>
              <span className={`type-badge type-${report.type.toLowerCase()}`}>
                {report.type}
              </span>
            </div>

            <div className="report-period">
              <span className="period-label">Period:</span>
              <span className="period-value">{report.period}</span>
            </div>

            <div className="report-summary">
              <p>{report.summary}</p>
            </div>

            <div className="report-metrics">
              {report.totalRevenue && (
                <div className="metric">
                  <span className="metric-label">Revenue:</span>
                  <span className="metric-value">
                    ${report.totalRevenue.toLocaleString()}
                  </span>
                </div>
              )}
              {report.totalItems && (
                <div className="metric">
                  <span className="metric-label">Items:</span>
                  <span className="metric-value">{report.totalItems}</span>
                </div>
              )}
              {report.totalTransactions && (
                <div className="metric">
                  <span className="metric-label">Transactions:</span>
                  <span className="metric-value">
                    {report.totalTransactions}
                  </span>
                </div>
              )}
              {report.totalProducts && (
                <div className="metric">
                  <span className="metric-label">Products:</span>
                  <span className="metric-value">{report.totalProducts}</span>
                </div>
              )}
            </div>

            <div className="report-footer">
              <div className="report-status">
                <span className={`status-badge ${report.status.toLowerCase()}`}>
                  {report.status}
                </span>
                <span className="generated-by">by {report.generatedBy}</span>
              </div>
              <span className="report-date">
                {new Date(report.dateGenerated).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsOverview;
