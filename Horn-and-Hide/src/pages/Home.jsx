import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to Horn & Hide System</h1>
      <p className="mb-6 text-gray-700">
        Manage ox byproducts efficiently. Track horns, hides, and sales all in one place.
      </p>

      <nav className="space-x-4">
        <Link
          to="/add-batch"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add Batch
        </Link>
        <Link
          to="/inventory"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Inventory
        </Link>
        <Link
          to="/sales"
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Sales
        </Link>
      </nav>
    </div>
  );
}
