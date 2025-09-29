import React from "react";
import { inventoryData, inventoryStats } from "../Data/inventoryData";
import "./InventoryOverview.css";

const InventoryOverview = () => {
  return (
    <div className="inventory-overview">
      <div className="section-header">
        <h2>Inventory Overview</h2>
        <div className="stats-summary">
          <div className="stat-item">
            <span className="stat-label">Total Items</span>
            <span className="stat-value">{inventoryStats.totalItems}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Value</span>
            <span className="stat-value">
              ${inventoryStats.totalValue.toLocaleString()}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Low Stock</span>
            <span className="stat-value warning">
              {inventoryStats.lowStockItems}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Critical</span>
            <span className="stat-value critical">
              {inventoryStats.criticalStockItems}
            </span>
          </div>
        </div>
      </div>

      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Value</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {inventoryData.map((item) => (
              <tr
                key={item.id}
                className={item.status.toLowerCase().replace(" ", "-")}
              >
                <td className="product-name">{item.productName}</td>
                <td className="category">{item.category}</td>
                <td className="stock">
                  <div className="stock-info">
                    <span className="current-stock">{item.currentStock}</span>
                    <span className="min-stock">/ {item.minimumStock}</span>
                  </div>
                </td>
                <td>
                  <span
                    className={`status-badge ${item.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="value">${item.totalValue.toLocaleString()}</td>
                <td className="date">
                  {new Date(item.lastUpdated).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryOverview;
