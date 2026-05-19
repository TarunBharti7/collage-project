import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AiOutlineUser, AiOutlineMail, AiOutlinePhone, AiOutlineHome, AiOutlineSearch } from "react-icons/ai";

const UserDetails = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:8000/api/users", { 
          withCredentials: true 
        });
        
        console.log("Users response:", res.data);
        
        // ✅ FIXED: Handle different response formats
        let usersData = [];
        
        if (res.data.status === "Success" && res.data.data) {
          // Backend returns { status: "Success", data: [...] }
          usersData = res.data.data;
        } else if (Array.isArray(res.data)) {
          // Backend returns array directly
          usersData = res.data;
        } else if (res.data.users) {
          // Backend returns { users: [...] }
          usersData = res.data.users;
        } else {
          usersData = [];
        }
        
        setUsers(usersData);
        setFilteredUsers(usersData);
        setError(null);
      } catch (err) {
        console.error("Error fetching user details:", err);
        
        if (err.response?.status === 401 || err.response?.status === 403) {
          navigate("/admin-login");
        } else {
          setError("Failed to load user details. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [navigate]);

  // Search functionality
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(
        (user) =>
          user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.user_id?.toString().includes(searchTerm)
      );
      setFilteredUsers(filtered);
    }
  }, [searchTerm, users]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] py-10 px-4 md:px-10">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded w-64 mx-auto mb-10"></div>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-2xl p-6">
                <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-4 bg-gray-200 rounded w-48"></div>
                  <div className="h-4 bg-gray-200 rounded w-36"></div>
                  <div className="h-4 bg-gray-200 rounded w-56"></div>
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex flex-col justify-center items-center">
        <div className="text-6xl mb-4">😕</div>
        <p className="text-red-500 text-lg mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Empty state
  if (users.length === 0) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex flex-col justify-center items-center">
        <div className="text-6xl mb-4">👥</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">No Users Found</h2>
        <p className="text-gray-500">No users have registered yet.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-10 px-4 md:px-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold text-[#282c3f] mb-4 md:mb-0">
          Users Overview
        </h1>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition"
          />
        </div>
      </div>

      {/* Stats Summary */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-pink-100 rounded-full">
              <AiOutlineUser className="text-2xl text-pink-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-2xl font-bold text-gray-800">{users.length}</p>
            </div>
          </div>
          {searchTerm && (
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-full">
                <AiOutlineSearch className="text-2xl text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Search Results</p>
                <p className="text-2xl font-bold text-gray-800">{filteredUsers.length}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Users Grid */}
      {filteredUsers.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500 text-lg">No users match your search.</p>
        </div>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user) => (
            <div
              key={user.user_id}
              className="bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-gray-200 hover:shadow-xl transition-all duration-300 p-6 transform hover:-translate-y-1"
            >
              {/* User Avatar */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#282c3f]">{user.name}</h2>
                  <span className="text-xs text-gray-400">ID: {user.user_id}</span>
                </div>
              </div>

              {/* User Details */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-700">
                  <AiOutlineMail className="text-gray-400 flex-shrink-0" />
                  <p className="text-sm truncate">{user.email}</p>
                </div>
                
                <div className="flex items-center gap-2 text-gray-700">
                  <AiOutlinePhone className="text-gray-400 flex-shrink-0" />
                  <p className="text-sm">{user.phone_num || "Not provided"}</p>
                </div>
                
                <div className="flex items-start gap-2 text-gray-700">
                  <AiOutlineHome className="text-gray-400 flex-shrink-0 mt-1" />
                  <p className="text-sm">
                    {user.address || "Not provided"}
                    {user.pincode && ` - ${user.pincode}`}
                  </p>
                </div>
              </div>

              {/* User Stats */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Joined: {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                    Active
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Results */}
      {filteredUsers.length === 0 && searchTerm && (
        <div className="text-center py-10">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-gray-500 text-lg">No users found matching "{searchTerm}"</p>
          <button
            onClick={() => setSearchTerm("")}
            className="mt-4 text-pink-500 hover:text-pink-600 font-semibold"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};

export default UserDetails;