import React from "react";
import { BiCategory } from "react-icons/bi";
import { Link } from "react-router-dom";

const Catagory = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center lg:gap-16 p-4">
      {/* Category Button */}
      <div className="flex gap-2 items-center border h-12 w-full lg:w-40 rounded-lg font-bold pl-4 mb-4 lg:mb-0 bg-black text-white">
        <BiCategory size={24} />
        <h3>All Category</h3>
      </div>

      {/* Links */}
      <div className="flex flex-wrap justify-center gap-4 lg:gap-48 lg:pl-32 font-bold text-lg w-full lg:w-auto">
        <Link
          to="/categoryshow/Clothes"
          className="text-gray-600 hover:underline hover:text-black cursor-pointer"
        >
          Clothes
        </Link>
        <Link
          to="/categoryshow/Handbags"
          className="text-gray-600 hover:underline hover:text-black cursor-pointer"
        >
          Handbags
        </Link>
        <Link
          to="/categoryshow/Jewellery"
          className="text-gray-600 hover:underline hover:text-black cursor-pointer"
        >
          Jewellery
        </Link>
        <Link
          to="/categoryshow/Shoes"
          className="text-gray-600 hover:underline hover:text-black cursor-pointer"
        >
          Shoes
        </Link>
      </div>
    </div>
  );
};

export default Catagory;
