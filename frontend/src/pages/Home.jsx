import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Slider from "../components/Slider";
import Catagory from "../components/Catagory";
import ProductSection from "../components/ProductSection";
import ShippingInfo from "../components/ShippingInfo";
import Footer from "../components/Footer";
import ChatBot from "../components/ChatBot";
import VoiceAssistant from "../components/VoiceAssistant/VoiceAssistant";
import ShoppingQuest from "../components/ShoppingQuest";

const Home = () => {
  const navigate = useNavigate();

   const handleVoiceSearch = (query) => {
    console.log('Voice search:', query);
    // Navigate or filter products
  };

  return (
    <div>
      <Navbar />
      <Catagory />
      <Slider />
      <ProductSection />

      <div className="w-full flex justify-center items-center gap-4 mb-20">
        <img
          src="https://www.ethnicplus.in/cdn/shop/files/poster1_780x.jpg?v=1750326696"
          alt="Promotional banner 1"
          className="w-[45vw] object-cover rounded-lg shadow-md hover:shadow-lg transition"
        />
        <img
          src="https://www.ethnicplus.in/cdn/shop/files/poster2_780x.jpg?v=1750326825"
          alt="Promotional banner 2"
          className="w-[45vw] object-cover rounded-lg shadow-md hover:shadow-lg transition"
        />
      </div>

      {/* ✅ Voice Assistant without currentProduct */}
      <VoiceAssistant 
        onSearch={handleVoiceSearch}
      />

      <ShippingInfo />
      <ShoppingQuest/>
      <ChatBot />
      <Footer />
    </div>
  );
};

export default Home;