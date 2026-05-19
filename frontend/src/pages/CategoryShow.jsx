import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const CategoryShow = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await axios.get("http://localhost:8000/api/products");
        
        console.log("All products:", response.data);
        console.log("Current category:", category);
        
        // ✅ Handle different response formats
        let allProducts = [];
        if (Array.isArray(response.data)) {
          allProducts = response.data;
        } else if (response.data.status === "Success" && response.data.data) {
          allProducts = response.data.data;
        } else if (response.data.products) {
          allProducts = response.data.products;
        }
        
        // ✅ Filter by category (case-insensitive)
        const filteredProducts = allProducts.filter(
          (product) => 
            product.category && 
            product.category.toLowerCase() === category?.toLowerCase()
        );
        
        console.log("Filtered products:", filteredProducts);
        setProducts(filteredProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  // Helper function to truncate text
  const truncateText = (text, maxLength = 20) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded w-64 mx-auto mb-8"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-16"></div>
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
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-8">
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

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-pink-600 mb-2">
          {category?.charAt(0).toUpperCase() + category?.slice(1)} Collection
        </h2>
        <p className="text-gray-500">
          {products.length} product{products.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Empty state */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-gray-500 text-lg mb-4">
            No products found in {category} category
          </p>
          <Link
            to="/"
            className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition"
          >
            Browse All Products
          </Link>
        </div>
      ) : (
        /* Products Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.product_id || product.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image_url || 'https://via.placeholder.com/300'}
                  alt={product.product_name}
                  className="w-full h-96 object-cover hover:scale-105 transition duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300?text=No+Image';
                  }}
                />
                {product.category && (
                  <span className="absolute top-2 left-2 bg-pink-500 text-white text-xs px-2 py-1 rounded-full">
                    {product.category}
                  </span>
                )}
              </div>

              {/* Product Details */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                  {product.product_name}
                </h3>
                
                {/* ✅ Fixed: Truncated description with tooltip */}
                <p 
                  className="text-gray-600 text-sm mb-3 cursor-help"
                  title={product.des} // Shows full description on hover
                >
                  {truncateText(product.des, 20)}
                </p>

                {/* Rating */}
                {product.rating && (
                  <div className="flex items-center gap-1 mb-3">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm text-gray-600">{product.rating}</span>
                    <span className="text-xs text-gray-400">
                      ({product.rating_count || 0})
                    </span>
                  </div>
                )}

                {/* Price and Action */}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-pink-600">
                    ₹{product.price}
                  </span>
                  <Link
                    to={`/order/${product.product_id || product.id}`}
                    className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 transition text-sm font-semibold"
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryShow;