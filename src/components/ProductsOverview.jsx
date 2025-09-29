import React from "react";
import { productsData, productStats } from "../Data/productsData";
import "./ProductsOverview.css";

const ProductsOverview = () => {
  return (
    <div className="products-overview">
      <div className="section-header">
        <h2>Products Overview</h2>
        <div className="stats-summary">
          <div className="stat-item">
            <span className="stat-label">Total Products</span>
            <span className="stat-value">{productStats.totalProducts}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Stock</span>
            <span className="stat-value">{productStats.totalStock}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Value</span>
            <span className="stat-value">
              ${productStats.totalValue.toLocaleString()}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Low Stock</span>
            <span className="stat-value warning">
              {productStats.lowStockProducts}
            </span>
          </div>
        </div>
      </div>

      <div className="products-grid">
        {productsData.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-header">
              <h3 className="product-name">{product.name}</h3>
              <span
                className={`grade-badge grade-${product.grade.toLowerCase()}`}
              >
                Grade {product.grade}
              </span>
            </div>

            <div className="product-details">
              <div className="detail-row">
                <span className="label">Category:</span>
                <span className="value">{product.category}</span>
              </div>
              <div className="detail-row">
                <span className="label">Price:</span>
                <span className="value price">${product.price}</span>
              </div>
              <div className="detail-row">
                <span className="label">Stock:</span>
                <span
                  className={`value ${product.stock < 50 ? "warning" : ""}`}
                >
                  {product.stock} units
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Supplier:</span>
                <span className="value">{product.supplier}</span>
              </div>
            </div>

            <div className="product-footer">
              <span className={`status-badge ${product.status.toLowerCase()}`}>
                {product.status}
              </span>
              <span className="date-added">
                Added: {new Date(product.dateAdded).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsOverview;
