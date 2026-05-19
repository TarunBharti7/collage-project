import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaStar, FaRegStar } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <FaStar key={i} className="text-yellow-400 inline-block" />
        ) : (
          <FaRegStar key={i} className="text-gray-300 inline-block" />
        ),
      );
    }
    return stars;
  };

  // ✅ Add to cart using localStorage
  const handleAddToCart = () => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = storedCart.find(
      (item) => item.product_id === product.product_id,
    );

    let updatedCart;
    if (existingProduct) {
      updatedCart = storedCart.map((item) =>
        item.product_id === product.product_id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      updatedCart = [...storedCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${product.product_name} added to cart 🛒`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-72 mx-auto border border-gray-300">
      <img
        src={product.image_url}
        alt={product.product_name}
        className="h-96 w-full object-cover mx-auto mb-3"
      />
      <div className="p-3">
        <h3 className="text-md font-semibold mb-1">{product.product_name}</h3>
        <p className="text-gray-600 mb-2 text-sm">
          {product.des?.slice(0, 20)}
          {product.des?.length > 20 ? "..." : ""}
        </p>
        <div className="mb-3">{renderStars(product.rating)}</div>

        <div className="flex justify-between items-center">
          <div>
            <span className="text-sm font-bold text-gray-600">
              ₹{product.price}.00
            </span>
            <span className="text-sm text-gray-400 line-through ml-2">
              ₹{product.price + 10}.00
            </span>
          </div>

          <div className="flex gap-2">
            <Link to={`/order/${product.product_id}`}>
              <button className="bg-orange-500 text-white px-3 py-1.5 rounded hover:bg-gray-800 transition text-sm">
                Buy
              </button>
            </Link>

            <button
              onClick={handleAddToCart}
              className="bg-gray-800 text-white p-2 rounded-full hover:bg-orange-500 transition"
            >
              <FaShoppingCart />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
