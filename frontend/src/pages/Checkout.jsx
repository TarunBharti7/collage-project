import React, { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // ✅ fetch user info from backend using token
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/users/user-by-token", {
        withCredentials: true,
      })
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error("User fetch error:", err);
        navigate("/login");
      });
  }, [navigate]);

  // ✅ calculate total
  const getTotal = () =>
    cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // ✅ send order confirmation email through backend
  // const sendOrderEmail = async (order) => {
  //   try {
  //     await axios.post("http://localhost:8000/send-email", {
  //       to: user.email,
  //       subject: `Order Confirmation — ${order.product_name}`,
  //       html: `
  //         <h2>Order Confirmation</h2>
  //         <p><b>Product:</b> ${order.product_name}</p>
  //         <p><b>Quantity:</b> ${order.quantity}</p>
  //         <p><b>Price:</b> $${order.price * order.quantity}</p>
  //         <p><b>Order Date:</b> ${order.orderDate}</p>
  //         <p><b>Expected Delivery:</b> ${order.deliveryDate}</p>
  //         <p><b>Payment Method:</b> ${order.paymentMethod}</p>
  //       `,
  //     });
  //     alert("Confirmation email sent!");
  //   } catch (err) {
  //     console.error("Failed to send email:", err);
  //   }
  // };

  // ✅ send one email with all products + total
  const sendOrderEmail = async (orders) => {
    const orderDate = new Date().toLocaleDateString();
    const deliveryDate = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    ).toLocaleDateString();

    // create product list in HTML
    const productListHTML = orders
      .map(
        (item, index) => `
      <tr>
        <td style="padding:8px; border:1px solid #ddd;">${index + 1}</td>
        <td style="padding:8px; border:1px solid #ddd;">${
          item.product_name
        }</td>
        <td style="padding:8px; border:1px solid #ddd;">${item.quantity}</td>
        <td style="padding:8px; border:1px solid #ddd;">$${item.price}</td>
        <td style="padding:8px; border:1px solid #ddd;">$${
          item.price * item.quantity
        }</td>
      </tr>
    `
      )
      .join("");

    const total = orders.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const htmlContent = `
    <div style="font-family:Arial, sans-serif; line-height:1.5;">
      <h2 style="color:#ff6600;">Order Confirmation</h2>
      <p>Hi ${user?.name || "Customer"},</p>
      <p>Thank you for shopping with us! Here are your order details:</p>

      <table style="border-collapse:collapse; width:100%; margin-top:10px;">
        <thead>
          <tr style="background:#f2f2f2;">
            <th style="padding:8px; border:1px solid #ddd;">#</th>
            <th style="padding:8px; border:1px solid #ddd;">Product</th>
            <th style="padding:8px; border:1px solid #ddd;">Quantity</th>
            <th style="padding:8px; border:1px solid #ddd;">Price</th>
            <th style="padding:8px; border:1px solid #ddd;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${productListHTML}
        </tbody>
      </table>

      <h3 style="margin-top:20px;">Grand Total: $${total.toFixed(2)}</h3>
      <p><b>Order Date:</b> ${orderDate}</p>
      <p><b>Expected Delivery:</b> ${deliveryDate}</p>
      <p><b>Payment Method:</b> Cash on Delivery</p>
      <p style="margin-top:20px;">We’ll notify you once your order is shipped. 😊</p>
    </div>
  `;

    try {
      await axios.post("http://localhost:8000/send-email", {
        to: user.email,
        subject: `Order Confirmation — ${orders.length} Product(s)`,
        html: htmlContent,
      });
      alert("Order confirmation email sent!");
    } catch (err) {
      console.error("Email sending failed:", err);
    }
  };

  // ✅ handle placing order
  const handlePlaceOrder = async () => {
    if (!user) return alert("Please login first");
    if (cart.length === 0) return alert("Cart is empty");

    const orderDate = new Date().toLocaleDateString();
    const deliveryDate = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    ).toLocaleDateString();

    const newOrders = cart.map((item) => ({
      ...item,
      orderDate,
      deliveryDate,
      paymentMethod: "Cash on Delivery",
    }));

    // ✅ save order in localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, ...newOrders])
    );

    // ✅ send email for each product
    await sendOrderEmail(newOrders);

    // ✅ clear cart and show success modal
    localStorage.removeItem("cart");
    setCart([]);
    setOrderPlaced(true);

    setTimeout(() => {
      setOrderPlaced(false);
      navigate("/order");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <h1 className="text-2xl font-bold text-center mb-6">🛒 Checkout</h1>

      {cart.length === 0 && !orderPlaced ? (
        <div className="text-center text-gray-600 text-lg mt-10">
          Your cart is empty 😢
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 relative">
          <h2 className="text-xl font-semibold mb-4">Your Order:</h2>

          {cart.map((item) => (
            <div
              key={item.product_id}
              className="flex justify-between items-center border-b py-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <div className="font-semibold">{item.product_name}</div>
                  <div className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </div>
                </div>
              </div>
              <div className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-4 border-t pt-3 font-bold">
            <span>Total:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>

          <div className="mt-4 p-3 border rounded bg-green-100 text-green-800 font-semibold">
            Payment Method: Cash on Delivery
          </div>

          <button
            onClick={handlePlaceOrder}
            className="mt-6 w-full bg-orange-500 hover:bg-gray-800 text-white px-6 py-2 rounded transition"
          >
            Place Order
          </button>

          {orderPlaced && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white p-6 rounded-lg flex flex-col items-center gap-3">
                <FaCheckCircle className="text-green-500 text-4xl" />
                <h2 className="font-bold text-lg">
                  Order Placed Successfully!
                </h2>
                <p>Your order will be delivered via Cash on Delivery.</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Checkout;
