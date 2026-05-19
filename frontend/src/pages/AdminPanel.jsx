import React, { useEffect, useState } from "react";
import {
  AiOutlineUser,
  AiOutlineShoppingCart,
  AiOutlineBarChart,
  AiOutlineSetting,
  AiOutlineLogout,
  AiOutlineHome,
} from "react-icons/ai";
import { IoReceiptOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminPanel = () => {
  const navigate = useNavigate();
  const [userCount, setUserCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data in parallel
        const [usersRes, productsRes, ordersRes, revenueRes] = await Promise.all([
          axios.get("http://localhost:8000/api/users", { withCredentials: true }),
          axios.get("http://localhost:8000/api/products"),
          axios.get("http://localhost:8000/api/orders/all"),
          axios.get("http://localhost:8000/api/orders/revenue")
        ]);

        console.log("Users response:", usersRes.data);
        console.log("Products response:", productsRes.data);
        console.log("Orders response:", ordersRes.data);
        console.log("Revenue response:", revenueRes.data);

        // ✅ FIXED: Handle users count
        if (usersRes.data.status === "Success" && usersRes.data.data) {
          setUserCount(usersRes.data.data.length || usersRes.data.count || 0);
        } else if (Array.isArray(usersRes.data)) {
          setUserCount(usersRes.data.length);
        } else if (usersRes.data.length) {
          setUserCount(usersRes.data.length);
        } else {
          setUserCount(0);
        }

        // ✅ Handle products count
        if (Array.isArray(productsRes.data)) {
          setProductCount(productsRes.data.length);
        } else if (productsRes.data.status === "Success" && productsRes.data.data) {
          setProductCount(productsRes.data.data.length);
        } else {
          setProductCount(0);
        }

        // ✅ FIXED: Handle orders count
        if (ordersRes.data.success && ordersRes.data.orders) {
          setOrderCount(ordersRes.data.orders.length);
        } else if (ordersRes.data.status === "Success" && ordersRes.data.data) {
          setOrderCount(ordersRes.data.data.length);
        } else {
          setOrderCount(0);
        }

        // ✅ FIXED: Handle revenue
        if (revenueRes.data.success && revenueRes.data.revenue) {
          // Handle case where revenue is array of objects
          const revenueData = revenueRes.data.revenue;
          if (Array.isArray(revenueData) && revenueData.length > 0) {
            setRevenue(revenueData[0].revenue || 0);
          } else if (typeof revenueData === 'number') {
            setRevenue(revenueData);
          } else {
            setRevenue(revenueData?.revenue || 0);
          }
        } else if (revenueRes.data.revenue) {
          setRevenue(revenueRes.data.revenue);
        } else {
          setRevenue(0);
        }

        setError(null);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        
        // If unauthorized, redirect to admin login
        if (err.response?.status === 401 || err.response?.status === 403) {
          navigate("/admin-login");
        } else {
          setError("Failed to load dashboard data. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/admin/logout",
        { withCredentials: true }
      );

      console.log("Logout response:", response.data);

      // ✅ FIXED: Check for lowercase 'status'
      if (response.data.status === "Success" || response.data.Status === "Success") {
        // Clear any stored data
        localStorage.clear();
        navigate("/");
      } else {
        alert("Failed to log out");
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("An error occurred during logout");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar Skeleton */}
        <div className="w-64 bg-pink-600 text-white p-6">
          <div className="animate-pulse">
            <div className="h-8 bg-pink-500 rounded w-32 mb-6"></div>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-10 bg-pink-500 rounded mb-3"></div>
            ))}
          </div>
        </div>
        {/* Main Content Skeleton */}
        <div className="flex-1 p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-32 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="h-6 bg-gray-200 rounded w-24 mb-4"></div>
                  <div className="h-12 bg-gray-200 rounded w-16"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <div className="w-64 bg-pink-600 text-white p-6">
          <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        </div>
        <div className="flex-1 flex flex-col justify-center items-center">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-pink-600 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
        
        <ul className="space-y-2 flex-1">
          <li className="flex items-center gap-2 cursor-pointer hover:bg-pink-700 rounded-lg p-3 transition">
            <AiOutlineHome className="text-xl" />
            <Link to="/admin">
              <span>Dashboard</span>
            </Link>
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:bg-pink-700 rounded-lg p-3 transition">
            <AiOutlineUser className="text-xl" />
            <Link to="/admin/user-details">
              <span>Users</span>
            </Link>
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:bg-pink-700 rounded-lg p-3 transition">
            <AiOutlineShoppingCart className="text-xl" />
            <Link to="/admin/add-product">
              <span>Products</span>
            </Link>
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:bg-pink-700 rounded-lg p-3 transition">
            <IoReceiptOutline className="text-xl" />
            <Link to="/admin/admin-order">
              <span>Orders</span>
            </Link>
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:bg-pink-700 rounded-lg p-3 transition">
            <AiOutlineBarChart className="text-xl" />
            <Link to="/admin/analytics">
              <span>Analytics</span>
            </Link>
          </li>
        </ul>

        {/* Logout at bottom */}
        <div className="mt-auto pt-4 border-t border-pink-500">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 cursor-pointer hover:bg-pink-700 rounded-lg p-3 transition w-full"
          >
            <AiOutlineLogout className="text-xl" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-700">Dashboard</h2>
          <p className="text-gray-500">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Users */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-pink-100 rounded-full">
                <AiOutlineUser className="text-2xl text-pink-600" />
              </div>
              <span className="text-green-500 text-sm font-semibold">Active</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600 mb-1">Total Users</h3>
            <p className="text-4xl font-bold text-gray-800">{userCount}</p>
          </div>

          {/* Total Products */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <AiOutlineShoppingCart className="text-2xl text-blue-600" />
              </div>
              <span className="text-green-500 text-sm font-semibold">In Stock</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600 mb-1">Total Products</h3>
            <p className="text-4xl font-bold text-gray-800">{productCount}</p>
          </div>

          {/* Orders */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-full">
                <IoReceiptOutline className="text-2xl text-yellow-600" />
              </div>
              <span className="text-blue-500 text-sm font-semibold">Processing</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600 mb-1">Total Orders</h3>
            <p className="text-4xl font-bold text-gray-800">{orderCount}</p>
          </div>

          {/* Revenue */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                <AiOutlineBarChart className="text-2xl text-green-600" />
              </div>
              <span className="text-green-500 text-sm font-semibold">+12.5%</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600 mb-1">Total Revenue</h3>
            <p className="text-4xl font-bold text-gray-800">
              ₹{parseFloat(revenue || 0).toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-gray-700 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link 
              to="/admin/user-details"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition text-center"
            >
              <AiOutlineUser className="text-3xl text-pink-500 mx-auto mb-2" />
              <span className="font-semibold text-gray-700">Manage Users</span>
            </Link>
            <Link 
              to="/add-product"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition text-center"
            >
              <AiOutlineShoppingCart className="text-3xl text-pink-500 mx-auto mb-2" />
              <span className="font-semibold text-gray-700">Add Product</span>
            </Link>
            <Link 
              to="/admin/admin-order"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition text-center"
            >
              <IoReceiptOutline className="text-3xl text-pink-500 mx-auto mb-2" />
              <span className="font-semibold text-gray-700">View Orders</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;