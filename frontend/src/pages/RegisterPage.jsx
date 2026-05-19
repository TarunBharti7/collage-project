import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone_num: "",
    address: "",
    pincode: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (error) setError("");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8000/api/users/register",
        formData
      );

      console.log("Registration response:", response.data);

      // ✅ FIXED: Check for lowercase 'status' (not 'Status')
      if (response.data.status === "Success") {
        // ✅ Try to send welcome email (don't block registration if it fails)
        try {
          await axios.post("http://localhost:8000/send-email", {
            to: formData.email,
            subject: "Welcome to Trendify 🎉",
            html: `
              <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f8f8f8; padding: 20px;">
                <div style="max-width: 600px; background: #fff; margin: auto; border-radius: 8px; padding: 20px;">
                  <h2 style="color: #ff6600;">Welcome to Trendify!</h2>
                  <p>Hi <b>${formData.name}</b>,</p>
                  <p>Thanks for being a part of <b>Trendify</b> — your one-stop shop for the latest trends!</p>
                  <p>We're excited to have you with us. Explore our newest collections and enjoy a seamless shopping experience.</p>
                  <p style="margin-top: 20px;">Warm regards,<br/><b>The Trendify Team</b></p>
                </div>
              </div>
            `,
          });
          console.log("Welcome email sent successfully");
        } catch (emailError) {
          console.log("Email sending failed, but registration was successful:", emailError.message);
          // Don't show this error to user as registration was successful
        }

        alert("Registration successful!");
        
        // Clear form
        setFormData({
          name: "",
          email: "",
          password: "",
          phone_num: "",
          address: "",
          pincode: "",
        });
        
        // ✅ Redirect to login
        navigate("/login");
      } else {
        // Handle error from backend
        setError(response.data.error || response.data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      
      // Handle different types of errors
      if (error.response) {
        // Server responded with error
        setError(error.response.data.error || error.response.data.message || "Registration failed");
      } else if (error.request) {
        // No response received
        setError("Unable to connect to server. Please check your connection.");
      } else {
        // Other errors
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Create an Account
        </h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            required
            minLength="6"
          />
          <input
            type="tel"
            name="phone_num"
            placeholder="Phone Number"
            value={formData.phone_num}
            onChange={handleChange}
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            required
          />
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white py-3 rounded-md font-bold transition duration-300 ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-pink-500 hover:bg-pink-600'
            }`}
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="text-gray-500 text-center mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-pink-500 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;