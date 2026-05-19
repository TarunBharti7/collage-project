import React, { useEffect, useState } from "react";
import { FaTrashAlt, FaPlus, FaMinus } from "react-icons/fa";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);

  // Flag to skip first run of localStorage update
  const [initialized, setInitialized] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
    setInitialized(true); // mark initialization complete
  }, []);

  // Update localStorage whenever cart changes AFTER initial load
  useEffect(() => {
    if (initialized) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, initialized]);

  // Increase quantity
  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.product_id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
  };

  // Decrease quantity (not below 1)
  const decreaseQty = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.product_id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  // Remove item
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.product_id !== id);
    setCart(updatedCart);
  };

  // Total price
  const getTotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };


  // ---------------- Proceed to Checkout ----------------
  const proceedToCheckout = () => {
    // Move cart items to 'order' key in localStorage
    const orderItems = cart.map((item) => ({
      ...item,
      deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      orderDate: new Date().toLocaleDateString(),
    }));

    localStorage.setItem("order", JSON.stringify(orderItems)); // <-- THIS IS THE KEY UPDATE

    navigate("/order"); // navigate to order page
  };
  // ------------------------------------------------------

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <h1 className="text-2xl font-bold text-center mb-6">🛒 Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-600 text-lg mt-10">
          Your cart is empty 😢
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {cart.map((item) => (
            <div
              key={item.product_id}
              className="flex flex-col sm:flex-row items-center justify-between border-b py-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <h3 className="text-md font-semibold">
                    {item.product_name}
                  </h3>
                  <p className="text-sm text-gray-500">${item.price}.00</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-3 sm:mt-0">
                <div className="flex items-center border rounded">
                  <button
                    onClick={() => decreaseQty(item.product_id)}
                    className="p-2 hover:bg-gray-200 transition"
                  >
                    <FaMinus size={12} />
                  </button>
                  <span className="px-3">{item.quantity}</span>
                  <button
                    onClick={() => increaseQty(item.product_id)}
                    className="p-2 hover:bg-gray-200 transition"
                  >
                    <FaPlus size={12} />
                  </button>
                </div>

                <p className="font-semibold text-gray-700">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => removeItem(item.product_id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-6">
            <h2 className="text-lg font-semibold">Total:</h2>
            <span className="text-xl font-bold text-orange-500">
              ${getTotal().toFixed(2)}
            </span>
          </div>

          <div className="flex justify-end mt-6">
            <button onClick={proceedToCheckout} className="bg-orange-500 hover:bg-gray-800 text-white px-6 py-2 rounded transition">
                <Link to="/checkout">Proceed to Checkout</Link>
              
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
