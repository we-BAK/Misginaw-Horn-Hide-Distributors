export const salesData = [
  {
    id: 1,
    customer: "Enkutatash Bar & Restaurant",
    product: "Premium Bull Hide A-Grade",
    quantity: 15,
    unitPrice: 300,
    totalAmount: 4500,
    date: "2025-01-20",
    status: "Completed",
    paymentMethod: "Cash",
  },
  {
    id: 2,
    customer: "Zegeye Bar & Restaurant",
    product: "Standard Bull Horn Set",
    quantity: 8,
    unitPrice: 150,
    totalAmount: 1200,
    date: "2025-01-19",
    status: "Completed",
    paymentMethod: "Bank Transfer",
  },
  {
    id: 3,
    customer: "Wakan Restaurant",
    product: "Economy Bull Skin",
    quantity: 25,
    unitPrice: 120,
    totalAmount: 3000,
    date: "2025-01-18",
    status: "Completed",
    paymentMethod: "Cash",
  },
  {
    id: 4,
    customer: "Lucy Lounge",
    product: "Premium Bull Hide B-Grade",
    quantity: 12,
    unitPrice: 250,
    totalAmount: 3000,
    date: "2025-01-17",
    status: "Pending",
    paymentMethod: "Bank Transfer",
  },
  {
    id: 5,
    customer: "Addis Ababa Grill",
    product: "Decorative Bull Horns",
    quantity: 6,
    unitPrice: 200,
    totalAmount: 1200,
    date: "2025-01-16",
    status: "Completed",
    paymentMethod: "Cash",
  },
  {
    id: 6,
    customer: "Enkutatash Bar & Restaurant",
    product: "Economy Bull Skin",
    quantity: 20,
    unitPrice: 120,
    totalAmount: 2400,
    date: "2025-01-15",
    status: "Completed",
    paymentMethod: "Bank Transfer",
  },
];

export const salesStats = {
  totalSales: salesData.length,
  totalRevenue: salesData.reduce((sum, sale) => sum + sale.totalAmount, 0),
  completedSales: salesData.filter((sale) => sale.status === "Completed")
    .length,
  pendingSales: salesData.filter((sale) => sale.status === "Pending").length,
  totalQuantitySold: salesData.reduce((sum, sale) => sum + sale.quantity, 0),
  averageSaleAmount:
    salesData.reduce((sum, sale) => sum + sale.totalAmount, 0) /
    salesData.length,
  monthlyRevenue: salesData
    .filter((sale) => {
      const saleDate = new Date(sale.date);
      const currentMonth = new Date().getMonth();
      return saleDate.getMonth() === currentMonth;
    })
    .reduce((sum, sale) => sum + sale.totalAmount, 0),
};
