import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* about section */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">About Us</h2>
          <p className="text-sm">
            We provide the latest fashion trends for modern girls, offering high-quality clothing and accessories at affordable prices.
          </p>
        </div>

        {/* quick links */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* customer support */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Customer Support</h2>
          <ul className="space-y-2">
            <li>Shipping Policy</li>
            <li>Returns & Exchanges</li>
            <li>Size Guide</li>
            <li>Track Order</li>
            <li>Customer Care</li>
          </ul>
        </div>

        {/* follow us */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Follow Us</h2>
          <div className="flex space-x-4">
            <FaFacebookF className="text-pink-500 hover:text-pink-600 cursor-pointer" />
            <FaInstagram className="text-pink-500 hover:text-pink-600 cursor-pointer" />
            <FaTwitter className="text-pink-500 hover:text-pink-600 cursor-pointer" />
            <FaLinkedinIn className="text-pink-500 hover:text-pink-600 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* footer bottom */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center">
        <p className="text-sm">© 2025 Your Brand Name. All Rights Reserved.</p>
        <div className="flex justify-center mt-4 space-x-4">
          <FaCcVisa className="text-gray-400" />
          <FaCcMastercard className="text-gray-400" />
          <FaCcPaypal className="text-gray-400" />
          <FaCcAmex className="text-gray-400" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
