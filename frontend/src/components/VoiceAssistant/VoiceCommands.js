// src/components/VoiceAssistant/VoiceCommands.js
export const voiceCommands = {
  greetings: {
    keywords: ["hello", "hi", "hey", "namaste", "lisa"],
    responses: [
      "Hello! How can I help you today?",
      "Hi there! What are you looking for?",
      "Namaste! Main aapki kya help kar sakti hoon?"
    ]
  },

  navigation: [
    { 
      command: ["go to home", "home page", "ghar jao", "homepage"],
      action: "navigate",
      path: "/",
      response: "Taking you to home page"
    },
    { 
      command: ["go to cart", "my cart", "show cart", "cart kholo"],
      action: "navigate",
      path: "/cart",
      response: "Opening your cart"
    },
    { 
      command: ["my orders", "order history", "orders dikhao"],
      action: "navigate",
      path: "/orders",
      response: "Showing your orders"
    },
    { 
      command: ["login page", "sign in", "login karo"],
      action: "navigate",
      path: "/login",
      response: "Opening login page"
    },
    { 
      command: ["register", "sign up", "naya account"],
      action: "navigate",
      path: "/register",
      response: "Opening registration page"
    }
  ],

  search: {
    prefix: ["search for", "find", "dhundho", "dikhao", "search karo"],
    response: "Searching for",
    action: "search"
  },

  productActions: [
    {
      command: ["add to cart", "cart mein dalo", "buy this"],
      action: "addToCart",
      response: "Added to cart!"
    },
    {
      command: ["buy now", "order now", "abhi khareedo"],
      action: "buyNow",
      response: "Taking you to order page"
    },
    {
      command: ["add to wishlist", "save for later", "wishlist mein dalo"],
      action: "addToWishlist",
      response: "Added to wishlist!"
    }
  ],

  cartActions: [
    {
      command: ["remove from cart", "cart se hatao", "delete"],
      action: "removeFromCart",
      response: "Removed from cart"
    },
    {
      command: ["clear cart", "cart khali karo", "sab hatao"],
      action: "clearCart",
      response: "Cart cleared"
    },
    {
      command: ["checkout", "place order", "order place karo"],
      action: "checkout",
      response: "Proceeding to checkout"
    }
  ],

  filters: [
    {
      command: ["sort by price low to high", "saste se mehnge"],
      action: "sort",
      value: "price_asc",
      response: "Sorting by price: low to high"
    },
    {
      command: ["sort by price high to low", "mehnge se saste"],
      action: "sort",
      value: "price_desc",
      response: "Sorting by price: high to low"
    },
    {
      command: ["under 500", "500 se kam", "budget"],
      action: "filter",
      value: { maxPrice: 500 },
      response: "Showing products under ₹500"
    },
    {
      command: ["under 1000", "1000 se kam"],
      action: "filter",
      value: { maxPrice: 1000 },
      response: "Showing products under ₹1000"
    }
  ],

  categoryBrowse: [
    {
      command: ["electronics", "gadgets"],
      action: "navigate",
      path: "/category/electronics",
      response: "Showing electronics"
    },
    {
      command: ["clothing", "kapde", "fashion"],
      action: "navigate",
      path: "/category/clothing",
      response: "Showing clothing items"
    },
    {
      command: ["shoes", "footwear", "joote"],
      action: "navigate",
      path: "/category/shoes",
      response: "Showing footwear collection"
    }
  ],

  help: [
    {
      command: ["what can you do", "help", "madad", "features"],
      response: "I can help you search products, add to cart, place orders, check prices, and navigate the website. Try saying 'search for shoes' or 'go to cart'!"
    },
    {
      command: ["what's on sale", "offers", "discount", "sale"],
      response: "Check our 'Day of the Deal' section for amazing offers! I can take you there if you want."
    }
  ]
};

export const getBestMatch = (transcript) => {
  const text = transcript.toLowerCase().trim();
  
  // Check all command categories
  for (const category of Object.values(voiceCommands)) {
    if (Array.isArray(category)) {
      for (const item of category) {
        if (item.command.some(cmd => text.includes(cmd))) {
          return item;
        }
      }
    }
  }
  
  return null;
};