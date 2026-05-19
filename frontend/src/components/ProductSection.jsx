import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axios from "axios";

const ProductSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:8000/api/products");
        
        console.log("Fetched Products:", response.data);
        
        // Handle both response formats
        if (Array.isArray(response.data)) {
          // Backend returns array directly
          setProducts(response.data);
        } else if (response.data.products) {
          // Backend returns object with products array
          setProducts(response.data.products);
        } else if (response.data.data) {
          // Backend returns object with data array
          setProducts(response.data.data);
        } else {
          console.warn("Unexpected response format:", response.data);
          setProducts([]);
        }
        
        setError(null);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products. Please try again later.");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="pt-20 mb-20 flex flex-col justify-center items-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-48 mb-10"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 p-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg h-64 w-48"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="pt-20 mb-20 flex flex-col justify-center items-center">
        <div className="text-center">
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (products.length === 0) {
    return (
      <div className="pt-20 mb-20 flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          Day Of The <span className="text-pink-500">Deal</span>
        </h2>
        <p className="text-gray-500">No products available at the moment.</p>
      </div>
    );
  }

  // Products loaded successfully
  return (
    <div className="pt-20 mb-20 flex flex-col justify-center items-center lg:flex-none lg:block">
      <h2 className="lg:pl-14 text-2xl font-bold text-gray-700">
        Day Of The <span className="text-pink-500">Deal</span>
      </h2>
      <p className="lg:pl-14 pt-1 mb-10 text-gray-500">
        Don't wait. The time will never be just right.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 p-4">
        {products.map((product) => (
          <ProductCard key={product.product_id || product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductSection;