import React from "react";
import { FaShippingFast, FaHeadphones, FaShieldAlt, FaThumbsUp } from "react-icons/fa";

const ShippingInfo = () => {
  const info = [
    { icon: <FaShippingFast />, title: "Free Shipping", desc: "Fast delivery on all orders." },
    { icon: <FaHeadphones />, title: "24/7 Support", desc: "We are here to help anytime." },
    { icon: <FaShieldAlt />, title: "Secure Payments", desc: "Safe and secure checkout." },
    { icon: <FaThumbsUp />, title: "Customer Satisfaction", desc: "Better care for better relations." },
  ];

  return (
    <div className="flex flex-wrap justify-around items-center gap-6 p-8 bg-gray-100 rounded-lg">
      {info.map((item, index) => (
        <div key={index} className="flex flex-col items-center text-center w-40 bg-white p-4 rounded-lg shadow-md">
          <div className="text-4xl text-pink-500 mb-3">{item.icon}</div>
          <h3 className="font-bold text-lg mb-2">{item.title}</h3>
          <p className="text-gray-600">{item.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default ShippingInfo;
