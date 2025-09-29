import React from "react";
import { salesData, salesStats } from "../Data/salesData";
import "./SalesOverview.css";

const SalesOverview = () => {
  return (
    <div className="sales-overview">
      <div className="section-header">
        <h2>Sales Overview</h2>
        <div className="stats-summary">
          <div className="stat-item">
            <span className="stat-label">Total Sales</span>
            <span className="stat-value">{salesStats.totalSales}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Revenue</span>
            <span className="stat-value">
              ${salesStats.totalRevenue.toLocaleString()}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Completed</span>
            <span className="stat-value">{salesStats.completedSales}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Pending</span>
            <span className="stat-value warning">
              {salesStats.pendingSales}
            </span>
          </div>
        </div>
      </div>

      <div className="sales-table">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {salesData.map((sale) => (
              <tr key={sale.id} className={sale.status.toLowerCase()}>
                <td className="customer-name">{sale.customer}</td>
                <td className="product-name">{sale.product}</td>
                <td className="quantity">{sale.quantity}</td>
                <td className="amount">${sale.totalAmount.toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${sale.status.toLowerCase()}`}>
                    {sale.status}
                  </span>
                </td>
                <td className="date">
                  {new Date(sale.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesOverview;
