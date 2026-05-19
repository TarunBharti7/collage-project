import React, { useEffect, useState } from "react";

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("order")) || [];
    setOrders(storedOrders);
  }, []);

  const cancelOrder = (id) => {
    const updatedOrders = orders.filter((item) => item.product_id !== id);
    setOrders(updatedOrders);
    localStorage.setItem("order", JSON.stringify(updatedOrders));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <h1 className="text-2xl font-bold text-center mb-6">📦 Your Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center text-gray-600 text-lg mt-10">
          No orders found 😢
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {orders.map((item) => (
            <div key={item.product_id} className="flex justify-between items-center border-b py-4">
              <div className="flex items-center gap-4">
                <img src={item.image_url} alt={item.product_name} className="w-20 h-20 object-cover rounded" />
                <div>
                  <h3 className="text-md font-semibold">{item.product_name}</h3>
                  <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                  <p className="text-sm text-gray-500">Order status: shipping</p>
                  <p className="text-sm text-gray-500">Delivery Date: {item.deliveryDate}</p>
                  <p className="text-sm text-gray-500">Order Date: {item.orderDate}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                <button
                  onClick={() => cancelOrder(item.product_id)}
                  className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
