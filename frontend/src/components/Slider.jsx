import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Slider = () => {
    const images = [
        "https://www.ethnicplus.in/cdn/shop/files/3_37951304-c08e-44c9-874e-c66b063dc544.jpg?v=1752084367&width=2000",
        "https://www.ethnicplus.in/cdn/shop/files/1_03ac5260-7141-4676-b1f8-d8318df825a4.jpg?v=1751950894&width=1500",
        "https://www.ethnicplus.in/cdn/shop/files/4.jpg?v=1752084367&width=2000",
    ];
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-slide logic
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [images.length]);

    const nextSlide = () => {
        setCurrentIndex((currentIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((currentIndex - 1 + images.length) % images.length);
    };

    return (
        <div className="relative w-full overflow-hidden h-[200px] lg:h-[575px]">
  <div
    className="absolute inset-0 flex transition-transform duration-700"
    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
  >
    {images.map((image, index) => (
      <div key={index} className="w-full flex-shrink-0">
        <Link to="/discount">
          <img
            src={image}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </Link>
      </div>
    ))}
  </div>

  {/* prev button */}
  <button
    className="absolute top-1/2 left-4 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-gray-700"
    onClick={prevSlide}
  >
    ❮
  </button>

  {/* next button */}
  <button
    className="absolute top-1/2 right-4 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow-md hover:bg-gray-700"
    onClick={nextSlide}
  >
    ❯
  </button>
</div>
    );
};

export default Slider;
