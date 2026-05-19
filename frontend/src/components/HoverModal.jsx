import { useState } from "react";
import { FaShoppingCart, FaBoxOpen } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function HoverModal({email}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Trigger Text */}
      <span className="px-0 py-2 rounded-lg cursor-pointer">
        {email}
      </span>

      {/* Small Modal */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl p-3 transition-all duration-200 z-50">
          <h3 className="text-gray-700 font-semibold mb-2 text-sm">
            Quick Actions
          </h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg cursor-pointer">
              <FaShoppingCart className="text-blue-600" />
              <span><Link to="/cart">Cart</Link></span>
            </li>
            <li className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg cursor-pointer">
              <FaBoxOpen className="text-green-600" />
              <span><Link to="/order">Orders</Link></span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
