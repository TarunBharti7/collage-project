import React, { useState, useEffect } from "react";
import { CiUser, CiLogout } from "react-icons/ci";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { FaShoppingCart, FaBoxOpen } from "react-icons/fa";
import { AiOutlineLogout } from "react-icons/ai";
import axios from "axios";
import HoverModal from "./HoverModal";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null); // Store full user object
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8000/api/users/user-by-token",
          {
            withCredentials: true,
          }
        );
        
        console.log("User data response:", res.data);
        
        // ✅ FIXED: Backend returns { status: "Success", data: { user_id, name, email, ... } }
        if (res.data.status === "Success" && res.data.data) {
          setUser(res.data.data); // Store the user object from data field
        } else if (res.data.email) {
          // Fallback if response format is different
          setUser(res.data);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("User fetch error:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:8000/api/users/logout", {
        withCredentials: true,
      });
      setUser(null);
      // Clear any stored user data
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <nav className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="flex justify-between items-center px-6 py-4 md:px-12">
        {/* Logo */}
        <Link to={"/"}>
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/038/516/357/small/ai-generated-eagle-logo-design-in-black-style-on-transparant-background-png.png"
            alt="logo"
            className="h-12"
          />
        </Link>

        {/* Search bar */}
        <div className="hidden lg:block flex-grow px-8">
          <input
            type="text"
            placeholder="Search Products..."
            className="w-full h-10 px-4 rounded-lg border-2 border-gray-400 focus:outline-none focus:border-pink-500 transition"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-8 font-bold text-gray-700 items-center">
          {loading ? (
            // Loading state
            <div className="animate-pulse bg-gray-200 h-8 w-20 rounded"></div>
          ) : user ? (
            // User is logged in
            <div className="flex items-center gap-5">
              <Link to="/order" className="flex items-center gap-1 hover:text-pink-500 transition" title="My Orders">
                <FaBoxOpen className="text-xl" />
                <span className="text-sm">Orders</span>
              </Link>
              
              <Link to="/cart" className="flex items-center gap-1 hover:text-pink-500 transition" title="Cart">
                <FaShoppingCart className="text-xl" />
                <span className="text-sm">Cart</span>
              </Link>

              <div className="flex gap-1 items-center">
                <FaUserCircle className="text-2xl" />
                <HoverModal email={user.email} name={user.name} />
              </div>

              <button
                onClick={handleLogout}
                className="flex gap-1 text-2xl hover:text-red-500 transition"
                title="Logout"
              >
                <AiOutlineLogout />
                <span className="text-base">Logout</span>
              </button>
            </div>
          ) : (
            // User is not logged in
            <>
              <h2 className="hover:text-pink-500 cursor-pointer transition">
                <Link to="/register">Register</Link>
              </h2>
              <h2 className="hover:text-pink-500 cursor-pointer transition">
                <Link to="/login">Login</Link>
              </h2>
              <h2 className="hover:text-pink-500 cursor-pointer transition">
                <Link to="/admin-login">Admin</Link>
              </h2>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-3xl text-gray-700 focus:outline-none"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white py-4 px-6 space-y-4 border-t">
          <input
            type="text"
            placeholder="Search Products..."
            className="w-full h-10 px-4 rounded-lg border border-gray-400 focus:outline-none focus:border-pink-500 mb-4"
          />
          
          {loading ? (
            <div className="animate-pulse bg-gray-200 h-8 w-20 rounded"></div>
          ) : user ? (
            // Mobile: User logged in
            <div className="space-y-3">
              <Link 
                to="/orders" 
                className="flex items-center gap-2 text-gray-700 hover:text-pink-500"
                onClick={toggleMenu}
              >
                <FaBoxOpen />
                <span>My Orders</span>
              </Link>
              
              <Link 
                to="/cart" 
                className="flex items-center gap-2 text-gray-700 hover:text-pink-500"
                onClick={toggleMenu}
              >
                <FaShoppingCart />
                <span>Cart</span>
              </Link>

              <div className="flex items-center gap-2 text-gray-700">
                <CiUser className="text-xl" />
                <HoverModal email={user.email} name={user.name} />
              </div>

              <button
                onClick={() => {
                  handleLogout();
                  toggleMenu();
                }}
                className="flex items-center gap-2 text-xl hover:text-red-500 w-full"
                title="Logout"
              >
                <CiLogout />
                <span className="text-base">Logout</span>
              </button>
            </div>
          ) : (
            // Mobile: User not logged in
            <>
              <Link 
                to="/register" 
                className="block hover:text-pink-500 cursor-pointer"
                onClick={toggleMenu}
              >
                Register
              </Link>
              <Link 
                to="/login" 
                className="block hover:text-pink-500 cursor-pointer"
                onClick={toggleMenu}
              >
                Login
              </Link>
              <Link 
                to="/admin-login" 
                className="block hover:text-pink-500 cursor-pointer"
                onClick={toggleMenu}
              >
                Admin
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;