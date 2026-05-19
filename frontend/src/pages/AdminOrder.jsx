import React, { useEffect, useState } from "react";
import axios from "axios";

const STATUS_OPTIONS = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const AdminOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:8000/api/orders/all")
      .then((res) => {
        setOrders(res.data.orders);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
        setLoading(false);
      });
  }, []);

  const handleStatusChange = (order_id, newStatus) => {
    axios
      .patch("http://localhost:8000/api/orders/update-status", { order_id, status: newStatus })
      .then((res) => {
        if (res.data.success) {
          setOrders((prev) =>
            prev.map((order) =>
              order.order_id === order_id ? { ...order, status: newStatus } : order
            )
          );
        } else {
          alert("Failed to update status");
        }
      })
      .catch(() => alert("Error updating status"));
  };

  if (loading) return <div className="text-center p-10 text-pink-500 font-semibold">Loading orders...</div>;

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-pink-600">Admin Orders</h1>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {orders.map((order) => (
          <div
            key={order.order_id}
            className="bg-white rounded-lg shadow-lg p-6 border border-pink-200 hover:shadow-pink-400 transition"
          >
            <p className="text-pink-700 mb-1"><span className="font-semibold">Order ID:</span> {order.order_id}</p>
            <p className="text-pink-700 mb-1"><span className="font-semibold">User ID:</span> {order.user_id}</p>
            <p className="text-pink-700 mb-1"><span className="font-semibold">Product ID:</span> {order.product_id}</p>
            <p className="text-pink-700 mb-1"><span className="font-semibold">Quantity:</span> {order.quantity}</p>
            <p className="text-pink-700 mb-1"><span className="font-semibold">Total Amount:</span> ${order.total_amount}</p>
            <p className="text-pink-700 mb-1"><span className="font-semibold">Order Day:</span> {order.order_day}</p>
            <p className="text-pink-700 mb-3"><span className="font-semibold">Delivery Expectation:</span> {order.delivery_expectation_day}</p>

            <div>
              <label
                className="block font-semibold mb-2 text-pink-600"
                htmlFor={`status-${order.order_id}`}
              >
                Status:
              </label>
              <select
                id={`status-${order.order_id}`}
                value={order.status}
                onChange={(e) => handleStatusChange(order.order_id, e.target.value)}
                className="w-full border border-pink-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrder;
