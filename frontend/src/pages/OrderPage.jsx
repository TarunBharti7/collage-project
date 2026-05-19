import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";

const OrderPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [user, setUser] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState(null);

  // Fetch product by ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/products/${id}`);
        console.log("Product data:", res.data);
        
        // ✅ Handle different response formats
        if (res.data.product_id) {
          setProduct(res.data); // Direct product object
        } else if (res.data.data) {
          setProduct(res.data.data); // { data: {...} }
        } else {
          setProduct(res.data);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product details");
      }
    };

    fetchProduct();
  }, [id]);

  // Fetch user by token
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8000/api/users/user-by-token", 
          { withCredentials: true }
        );
        
        console.log("User data:", res.data);
        
        // ✅ FIXED: Backend returns { status: "Success", data: { user_id, name, email, ... } }
        if (res.data.status === "Success" && res.data.data) {
          setUser(res.data.data); // Extract user from data field
        } else if (res.data.user_id) {
          setUser(res.data); // Direct user object
        } else {
          setUser(res.data);
        }
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching user:", err);
        setLoading(false);
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // Function to send email via backend
  const sendOrderEmail = async (order) => {
    try {
      await axios.post("http://localhost:8000/send-email", {
        to: user.email,
        subject: `Order Confirmation — ${order.product_name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px;">
            <h2 style="color: #ff6600;">Order Confirmation</h2>
            <p>Hi <b>${user.name}</b>,</p>
            <p>Thank you for your order! Here are your order details:</p>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr style="background-color: #f8f8f8;">
                <td style="padding: 10px; border: 1px solid #ddd;"><b>Product</b></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.product_name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><b>Quantity</b></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.quantity}</td>
              </tr>
              <tr style="background-color: #f8f8f8;">
                <td style="padding: 10px; border: 1px solid #ddd;"><b>Total Amount</b></td>
                <td style="padding: 10px; border: 1px solid #ddd;">₹${order.price * order.quantity}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><b>Order Date</b></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.orderDate}</td>
              </tr>
              <tr style="background-color: #f8f8f8;">
                <td style="padding: 10px; border: 1px solid #ddd;"><b>Expected Delivery</b></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.deliveryDate}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><b>Payment Method</b></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.paymentMethod}</td>
              </tr>
            </table>
            <p>We'll notify you when your order ships!</p>
            <p style="margin-top: 20px;">Warm regards,<br/><b>The Trendify Team</b></p>
          </div>
        `,
      });
      console.log("Confirmation email sent");
    } catch (err) {
      console.error("Failed to send email:", err);
    }
  };

  const handleOrder = async () => {
    if (!product || !user) {
      alert("Please login to place an order");
      navigate("/login");
      return;
    }

    setPlacing(true);
    setError(null);

    const total_amount = product.price * quantity;
    const orderDate = new Date();
    const deliveryDate = new Date(orderDate);
    deliveryDate.setDate(orderDate.getDate() + 7);
    const delivery_expectation_day = deliveryDate.toISOString().split("T")[0];

    try {
      // Send to backend orders table
      const res = await axios.post("http://localhost:8000/api/orders/add", {
        user_id: user.user_id,
        product_id: product.product_id,
        quantity,
        total_amount,
        delivery_expectation_day,
      });

      console.log("Order response:", res.data);

      if (res.data.success) {
        // Save to localStorage
        const existingOrders = JSON.parse(localStorage.getItem("order")) || [];
        const newOrder = {
          order_id: res.data.order_id || Date.now(),
          product_id: product.product_id,
          product_name: product.product_name,
          image_url: product.image_url,
          price: product.price,
          quantity,
          total_amount,
          orderDate: orderDate.toLocaleDateString(),
          deliveryDate: deliveryDate.toLocaleDateString(),
          paymentMethod: "Cash on Delivery",
          status: "pending",
        };
        localStorage.setItem("order", JSON.stringify([...existingOrders, newOrder]));

        // Send confirmation email (don't block on failure)
        try {
          await sendOrderEmail(newOrder);
        } catch (emailErr) {
          console.log("Email failed but order placed:", emailErr);
        }

        alert("Order placed successfully!");
        navigate("/order"); // Redirect to orders page
      } else {
        setError(res.data.message || "Failed to place order");
      }
    } catch (err) {
      console.error("Order failed:", err);
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Navbar />
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !product) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Navbar />
        <div className="flex flex-col justify-center items-center h-96">
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!product || !user) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Navbar />
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      
      <div className="flex flex-col lg:flex-row justify-center items-start gap-10 mt-10 px-6 lg:px-20 mb-20">
        {/* Product Image */}
        <div className="w-full lg:w-[450px]">
          <img
            className="w-full rounded-xl shadow-md object-cover"
            src={product.image_url || 'https://via.placeholder.com/450'}
            alt={product.product_name}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/450?text=No+Image';
            }}
          />
        </div>

        {/* Order Details */}
        <div className="w-full lg:w-[600px] bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            {product.product_name}
          </h2>
          
          {product.category && (
            <span className="inline-block bg-pink-100 text-pink-600 text-xs px-2 py-1 rounded-full mb-3">
              {product.category}
            </span>
          )}
          
          <p className="text-gray-600 mb-3">{product.des}</p>
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-yellow-500">★</span>
            <span className="text-gray-600">{product.rating || 0}</span>
            <span className="text-gray-400 text-sm">({product.rating_count || 0} reviews)</span>
          </div>
          
          <p className="text-2xl font-bold text-pink-600 mb-4">₹{product.price}</p>

          {/* Quantity Selector */}
          <div className="flex items-center space-x-4 mb-5">
            <p className="text-gray-700 font-medium">Quantity:</p>
            <button 
              className="w-9 h-9 border rounded-full flex items-center justify-center text-xl font-bold hover:bg-gray-100 disabled:opacity-50"
              onClick={decrement}
              disabled={quantity <= 1}
            >
              −
            </button>
            <span className="text-lg w-10 text-center font-medium">{quantity}</span>
            <button 
              className="w-9 h-9 border rounded-full flex items-center justify-center text-xl font-bold hover:bg-gray-100"
              onClick={increment}
            >
              +
            </button>
          </div>

          {/* Total Amount */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-medium">Total Amount:</span>
              <span className="text-green-600 font-bold text-xl">₹{product.price * quantity}</span>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="text-gray-700 space-y-2 mb-6 bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">Delivery Details</h3>
            <p><span className="font-medium">Name:</span> {user.name}</p>
            <p><span className="font-medium">Email:</span> {user.email}</p>
            <p><span className="font-medium">Address:</span> {user.address || 'Not provided'}</p>
            <p><span className="font-medium">Pincode:</span> {user.pincode || 'Not provided'}</p>
            <p><span className="font-medium">Order Date:</span> {new Date().toLocaleDateString()}</p>
            <p>
              <span className="font-medium">Expected Delivery:</span>{" "}
              {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
            </p>
            <p><span className="font-medium">Payment Method:</span> Cash on Delivery</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-4">
              {error}
            </div>
          )}

          {/* Place Order Button */}
          <button
            onClick={handleOrder}
            disabled={placing}
            className={`w-full text-white py-3 rounded-md transition duration-200 font-semibold text-lg ${
              placing 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-pink-600 hover:bg-pink-700'
            }`}
          >
            {placing ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Placing Order...
              </span>
            ) : (
              'Place Order'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;