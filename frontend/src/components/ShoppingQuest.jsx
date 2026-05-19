// src/components/FashionDesigner/FashionDesigner.jsx
import React, { useState, useCallback } from 'react';

const FashionDesigner = () => {
  // Available dress components
  const [components] = useState({
    tops: [
      { id: 't1', name: 'Crop Top', emoji: '👚', color: '#FF6B6B', type: 'top', style: 'casual' },
      { id: 't2', name: 'Blouse', emoji: '👔', color: '#4ECDC4', type: 'top', style: 'formal' },
      { id: 't3', name: 'T-Shirt', emoji: '👕', color: '#45B7D1', type: 'top', style: 'casual' },
      { id: 't4', name: 'Tank Top', emoji: '🎽', color: '#96CEB4', type: 'top', style: 'sporty' },
      { id: 't5', name: 'Off-Shoulder', emoji: '🌸', color: '#FFB6C1', type: 'top', style: 'party' },
      { id: 't6', name: 'Sweater', emoji: '🧶', color: '#DDA0DD', type: 'top', style: 'winter' },
      { id: 't7', name: 'Halter Neck', emoji: '✨', color: '#FFD700', type: 'top', style: 'party' },
      { id: 't8', name: 'Kurti', emoji: '🪷', color: '#FF8C69', type: 'top', style: 'ethnic' },
    ],
    bottoms: [
      { id: 'b1', name: 'Jeans', emoji: '👖', color: '#4169E1', type: 'bottom', style: 'casual' },
      { id: 'b2', name: 'Skirt', emoji: '👗', color: '#FF69B4', type: 'bottom', style: 'party' },
      { id: 'b3', name: 'Shorts', emoji: '🩳', color: '#87CEEB', type: 'bottom', style: 'casual' },
      { id: 'b4', name: 'Palazzo', emoji: '🩰', color: '#DDA0DD', type: 'bottom', style: 'ethnic' },
      { id: 'b5', name: 'Mini Skirt', emoji: '💃', color: '#FF1493', type: 'bottom', style: 'party' },
      { id: 'b6', name: 'Leggings', emoji: '🦵', color: '#2F4F4F', type: 'bottom', style: 'sporty' },
      { id: 'b7', name: 'Trousers', emoji: '👔', color: '#8B4513', type: 'bottom', style: 'formal' },
      { id: 'b8', name: 'Lehenga', emoji: '🌟', color: '#FF4500', type: 'bottom', style: 'ethnic' },
    ],
    dresses: [
      { id: 'd1', name: 'Sundress', emoji: '👗', color: '#FFB6C1', type: 'dress', style: 'casual' },
      { id: 'd2', name: 'Gown', emoji: '👰', color: '#FFF0F5', type: 'dress', style: 'party' },
      { id: 'd3', name: 'Cocktail Dress', emoji: '🍸', color: '#FF0000', type: 'dress', style: 'party' },
      { id: 'd4', name: 'Maxi Dress', emoji: '🌺', color: '#FF6347', type: 'dress', style: 'casual' },
      { id: 'd5', name: 'Anarkali', emoji: '🪷', color: '#FFD700', type: 'dress', style: 'ethnic' },
      { id: 'd6', name: 'A-Line Dress', emoji: '💝', color: '#EE82EE', type: 'dress', style: 'formal' },
    ],
    accessories: [
      { id: 'a1', name: 'Necklace', emoji: '📿', color: '#FFD700', type: 'accessory', style: 'party' },
      { id: 'a2', name: 'Earrings', emoji: '💎', color: '#C0C0C0', type: 'accessory', style: 'party' },
      { id: 'a3', name: 'Watch', emoji: '⌚', color: '#8B4513', type: 'accessory', style: 'formal' },
      { id: 'a4', name: 'Handbag', emoji: '👜', color: '#8B0000', type: 'accessory', style: 'casual' },
      { id: 'a5', name: 'Sunglasses', emoji: '🕶️', color: '#000000', type: 'accessory', style: 'casual' },
      { id: 'a6', name: 'Belt', emoji: '⛓️', color: '#D2691E', type: 'accessory', style: 'casual' },
      { id: 'a7', name: 'Bracelet', emoji: '💫', color: '#FFD700', type: 'accessory', style: 'party' },
      { id: 'a8', name: 'Scarf', emoji: '🧣', color: '#FF69B4', type: 'accessory', style: 'winter' },
      { id: 'a9', name: 'Hair Band', emoji: '🎀', color: '#FF1493', type: 'accessory', style: 'casual' },
      { id: 'a10', name: 'Bangles', emoji: '✨', color: '#32CD32', type: 'accessory', style: 'ethnic' },
    ],
    shoes: [
      { id: 's1', name: 'Heels', emoji: '👠', color: '#FF0000', type: 'shoes', style: 'party' },
      { id: 's2', name: 'Sneakers', emoji: '👟', color: '#FFFFFF', type: 'shoes', style: 'casual' },
      { id: 's3', name: 'Boots', emoji: '👢', color: '#8B4513', type: 'shoes', style: 'winter' },
      { id: 's4', name: 'Sandals', emoji: '👡', color: '#FFD700', type: 'shoes', style: 'casual' },
      { id: 's5', name: 'Ballet Flats', emoji: '🥿', color: '#FFB6C1', type: 'shoes', style: 'casual' },
      { id: 's6', name: 'Juttis', emoji: '👢', color: '#C0C0C0', type: 'shoes', style: 'ethnic' },
      { id: 's7', name: 'Wedges', emoji: '👡', color: '#D2691E', type: 'shoes', style: 'party' },
      { id: 's8', name: 'Loafers', emoji: '👞', color: '#000000', type: 'shoes', style: 'formal' },
    ],
    hairstyles: [
      { id: 'h1', name: 'Long Hair', emoji: '💁‍♀️', color: '#8B4513', type: 'hair', style: 'casual' },
      { id: 'h2', name: 'Bun', emoji: '👩‍🦰', color: '#A0522D', type: 'hair', style: 'formal' },
      { id: 'h3', name: 'Ponytail', emoji: '👱‍♀️', color: '#FFD700', type: 'hair', style: 'sporty' },
      { id: 'h4', name: 'Curly Hair', emoji: '👩‍🦱', color: '#2F4F4F', type: 'hair', style: 'party' },
      { id: 'h5', name: 'Bob Cut', emoji: '💇‍♀️', color: '#4B0082', type: 'hair', style: 'casual' },
      { id: 'h6', name: 'Braids', emoji: '👧', color: '#D2691E', type: 'hair', style: 'ethnic' },
    ],
    makeup: [
      { id: 'm1', name: 'Red Lipstick', emoji: '💄', color: '#FF0000', type: 'makeup', style: 'party' },
      { id: 'm2', name: 'Pink Lipstick', emoji: '💋', color: '#FF69B4', type: 'makeup', style: 'casual' },
      { id: 'm3', name: 'Glitter Eyes', emoji: '✨', color: '#FFD700', type: 'makeup', style: 'party' },
      { id: 'm4', name: 'Natural Look', emoji: '🌸', color: '#FFB6C1', type: 'makeup', style: 'casual' },
      { id: 'm5', name: 'Smokey Eyes', emoji: '🖤', color: '#2F4F4F', type: 'makeup', style: 'party' },
      { id: 'm6', name: 'Blush', emoji: '😊', color: '#FF69B4', type: 'makeup', style: 'casual' },
    ],
    backgrounds: [
      { id: 'bg1', name: 'Beach', emoji: '🏖️', color: '#87CEEB', type: 'background' },
      { id: 'bg2', name: 'Party', emoji: '🎉', color: '#FF69B4', type: 'background' },
      { id: 'bg3', name: 'Garden', emoji: '🌺', color: '#90EE90', type: 'background' },
      { id: 'bg4', name: 'City', emoji: '🌆', color: '#4B0082', type: 'background' },
      { id: 'bg5', name: 'Palace', emoji: '🏰', color: '#FFD700', type: 'background' },
      { id: 'bg6', name: 'Runway', emoji: '🌟', color: '#C0C0C0', type: 'background' },
    ]
  });

  // State for selected items
  const [selectedItems, setSelectedItems] = useState({
    top: null,
    bottom: null,
    dress: null,
    accessory: null,
    accessory2: null,
    shoes: null,
    hair: null,
    makeup: null,
    background: { id: 'bg2', name: 'Party', emoji: '🎉', color: '#FF69B4', type: 'background' }
  });

  const [score, setScore] = useState(0);
  const [showMessage, setShowMessage] = useState('');
  const [activeCategory, setActiveCategory] = useState('tops');
  const [outfitName, setOutfitName] = useState('');
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [showCelebration, setShowCelebration] = useState(false);

  // Drag and Drop
  const [draggedItem, setDraggedItem] = useState(null);

  const handleDragStart = (item) => {
    setDraggedItem(item);
  };

  const handleDrop = (slotType) => {
    if (draggedItem && draggedItem.type === slotType) {
      setSelectedItems(prev => ({ ...prev, [slotType]: draggedItem }));
      setScore(prev => prev + 10);
      showTemporaryMessage(`✨ ${draggedItem.name} added! +10 points`);
    }
    setDraggedItem(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Click to select
  const selectItem = (item) => {
    setSelectedItems(prev => ({ ...prev, [item.type]: item }));
    setScore(prev => prev + 5);
    showTemporaryMessage(`✅ ${item.name} selected! +5 points`);
  };

  // Remove item
  const removeItem = (slotType) => {
    setSelectedItems(prev => ({ ...prev, [slotType]: null }));
    showTemporaryMessage('🗑️ Item removed');
  };

  // Show message temporarily
  const showTemporaryMessage = (msg) => {
    setShowMessage(msg);
    setTimeout(() => setShowMessage(''), 2000);
  };

  // Save outfit
  const saveOutfit = () => {
    if (!outfitName.trim()) {
      showTemporaryMessage('⚠️ Please name your outfit first!');
      return;
    }
    const newOutfit = {
      id: Date.now(),
      name: outfitName,
      items: { ...selectedItems },
      date: new Date().toLocaleDateString()
    };
    setSavedOutfits(prev => [...prev, newOutfit]);
    setOutfitName('');
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2000);
    showTemporaryMessage('🎉 Outfit saved successfully!');
  };

  // Load outfit
  const loadOutfit = (outfit) => {
    setSelectedItems(outfit.items);
    showTemporaryMessage(`👗 Loaded: ${outfit.name}`);
  };

  // Delete saved outfit
  const deleteOutfit = (id) => {
    setSavedOutfits(prev => prev.filter(o => o.id !== id));
    showTemporaryMessage('🗑️ Outfit deleted');
  };

  // Calculate style score
  const getStyleScore = () => {
    const selected = Object.values(selectedItems).filter(Boolean);
    return selected.length * 10;
  };

  // Random outfit generator
  const randomOutfit = () => {
    const categories = ['tops', 'bottoms', 'accessories', 'shoes', 'hairstyles', 'makeup'];
    const randomItems = {};
    
    categories.forEach(cat => {
      const items = components[cat];
      const random = items[Math.floor(Math.random() * items.length)];
      randomItems[random.type] = random;
    });
    
    setSelectedItems(randomItems);
    setScore(prev => prev + 25);
    showTemporaryMessage('🎲 Random outfit generated! +25 points');
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 1500);
  };

  // Clear all
  const clearAll = () => {
    setSelectedItems({
      top: null, bottom: null, dress: null, accessory: null,
      accessory2: null, shoes: null, hair: null, makeup: null,
      background: selectedItems.background
    });
    showTemporaryMessage('🔄 Canvas cleared!');
  };

  // Categories for tabs
  const categories = [
    { key: 'tops', label: '👚 Tops', items: components.tops },
    { key: 'bottoms', label: '👖 Bottoms', items: components.bottoms },
    { key: 'dresses', label: '👗 Dresses', items: components.dresses },
    { key: 'accessories', label: '💎 Accessories', items: components.accessories },
    { key: 'shoes', label: '👠 Shoes', items: components.shoes },
    { key: 'hairstyles', label: '💇 Hair', items: components.hairstyles },
    { key: 'makeup', label: '💄 Makeup', items: components.makeup },
    { key: 'backgrounds', label: '🎨 Background', items: components.backgrounds },
  ];

  // Character SVG
  const CharacterPreview = () => {
    const bg = selectedItems.background;
    const hair = selectedItems.hair;
    const top = selectedItems.top || selectedItems.dress;
    const bottom = selectedItems.bottom;
    const shoes = selectedItems.shoes;
    const accessory = selectedItems.accessory;
    const makeup = selectedItems.makeup;

    return (
      <div 
        className="relative w-full h-96 rounded-2xl overflow-hidden transition-all duration-500"
        style={{ backgroundColor: bg?.color || '#FFB6C1' }}
      >
        {/* Background Emoji */}
        <div className="absolute top-2 left-2 text-3xl opacity-30">
          {bg?.emoji || '🎉'}
        </div>
        
        {/* Character */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
          {/* Hair */}
          <div className="text-7xl -mb-4 relative z-10">
            {hair?.emoji || '💁‍♀️'}
          </div>
          
          {/* Face with makeup */}
          {/* <div className="text-6xl -mb-2 relative z-20">
            {makeup?.emoji ? '😊' : '😊'}
          </div> */}
          
          {/* Top/Body */}
          <div className="text-8xl -mb-4 relative z-10" style={{ color: top?.color }}>
            {top?.emoji || '👚'}
          </div>
          
          {/* Bottom */}
          {bottom && (
            <div className="text-7xl -mb-2 relative z-10" style={{ color: bottom.color }}>
              {bottom.emoji}
            </div>
          )}
          
          {/* Shoes */}
          <div className="text-6xl relative z-10" style={{ color: shoes?.color }}>
            {shoes?.emoji || '👡'}
          </div>
        </div>
        
        {/* Accessories */}
        {accessory && (
          <div className="absolute top-8 right-8 text-4xl animate-bounce">
            {accessory.emoji}
          </div>
        )}
        
        {/* Selected items labels */}
        <div className="absolute bottom-2 right-2 bg-black/30 backdrop-blur-sm rounded-lg p-2 text-white text-xs">
          {Object.values(selectedItems).filter(Boolean).length} items
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-pink-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            👗 Fashion Designer
          </h1>
          <p className="text-gray-600">Create your dream outfit! Drag, drop & design!</p>
          <div className="flex items-center justify-center gap-4 mt-2">
            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
              ⭐ {score} Points
            </span>
            <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm">
              🎨 {getStyleScore()} Style Score
            </span>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Panel - Categories & Items */}
          <div className="lg:col-span-1 space-y-3">
            {/* Category Tabs */}
            <div className="bg-white rounded-2xl shadow-lg p-3">
              <div className="flex flex-wrap gap-1">
                {categories.map(cat => (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                      activeCategory === cat.key
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Items Grid */}
            <div className="bg-white rounded-2xl shadow-lg p-3 max-h-96 overflow-y-auto">
              <h3 className="font-bold text-gray-700 mb-2 flex items-center gap-2">
                {categories.find(c => c.key === activeCategory)?.label}
                <span className="text-xs text-gray-400 font-normal">
                  (Click to add, Drag to slots)
                </span>
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {categories.find(c => c.key === activeCategory)?.items.map(item => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => handleDragStart(item)}
                    onClick={() => selectItem(item)}
                    className={`p-3 rounded-xl text-center cursor-pointer transition-all hover:scale-105 border-2 ${
                      Object.values(selectedItems).find(s => s?.id === item.id)
                        ? 'border-pink-500 bg-pink-50 shadow-md scale-105'
                        : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                    }`}
                    title={`${item.name} - ${item.style} style`}
                  >
                    <div className="text-3xl mb-1">{item.emoji}</div>
                    <p className="text-xs font-semibold text-gray-700 truncate">{item.name}</p>
                    <span className="text-xs text-gray-400 capitalize">{item.style}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-2xl shadow-lg p-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={randomOutfit}
                  className="py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-sm hover:scale-105 transition shadow-md"
                >
                  🎲 Random
                </button>
                <button
                  onClick={clearAll}
                  className="py-2 bg-gray-500 text-white rounded-xl font-bold text-sm hover:scale-105 transition shadow-md"
                >
                  🗑️ Clear
                </button>
              </div>
            </div>
          </div>

          {/* Center - Character Preview */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-3">
              <CharacterPreview />
              
              {/* Drop Slots */}
              <div className="grid grid-cols-2 gap-2 mt-3">
                {[
                  { slot: 'top', label: '👚 Top', type: 'top' },
                  { slot: 'bottom', label: '👖 Bottom', type: 'bottom' },
                  { slot: 'dress', label: '👗 Dress', type: 'dress' },
                  { slot: 'shoes', label: '👠 Shoes', type: 'shoes' },
                  { slot: 'hair', label: '💇 Hair', type: 'hair' },
                  { slot: 'makeup', label: '💄 Makeup', type: 'makeup' },
                  { slot: 'accessory', label: '💎 Acc 1', type: 'accessory' },
                  { slot: 'accessory2', label: '👜 Acc 2', type: 'accessory' },
                ].map(slot => (
                  <div
                    key={slot.slot}
                    onDrop={() => handleDrop(slot.type)}
                    onDragOver={handleDragOver}
                    className={`p-2 rounded-xl border-2 border-dashed text-center min-h-16 transition-all ${
                      draggedItem?.type === slot.type
                        ? 'border-pink-400 bg-pink-50 scale-105'
                        : 'border-gray-300 bg-gray-50'
                    } ${selectedItems[slot.slot] ? 'border-solid border-green-400 bg-green-50' : ''}`}
                  >
                    {selectedItems[slot.slot] ? (
                      <div className="relative">
                        <span className="text-2xl">{selectedItems[slot.slot].emoji}</span>
                        <p className="text-xs font-semibold truncate">{selectedItems[slot.slot].name}</p>
                        <button
                          onClick={() => removeItem(slot.slot)}
                          className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400">{slot.label}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Save & Load */}
          <div className="lg:col-span-1 space-y-3">
            {/* Save Outfit */}
            <div className="bg-white rounded-2xl shadow-lg p-4">
              <h3 className="font-bold text-gray-700 mb-3">💾 Save Outfit</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={outfitName}
                  onChange={(e) => setOutfitName(e.target.value)}
                  placeholder="Name your outfit..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-pink-500"
                />
                <button
                  onClick={saveOutfit}
                  className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-bold hover:scale-105 transition"
                >
                  Save
                </button>
              </div>
            </div>

            {/* Current Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-4">
              <h3 className="font-bold text-gray-700 mb-2">✨ Current Look</h3>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {Object.entries(selectedItems).map(([key, item]) => 
                  item ? (
                    <div key={key} className="flex items-center gap-2 text-sm">
                      <span>{item.emoji}</span>
                      <span className="flex-1">{item.name}</span>
                      <span className="text-xs text-gray-400 capitalize">{key}</span>
                    </div>
                  ) : null
                )}
                {Object.values(selectedItems).filter(Boolean).length === 0 && (
                  <p className="text-gray-400 text-sm">No items selected yet!</p>
                )}
              </div>
            </div>

            {/* Saved Outfits */}
            <div className="bg-white rounded-2xl shadow-lg p-4">
              <h3 className="font-bold text-gray-700 mb-2">👗 Saved Outfits ({savedOutfits.length})</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {savedOutfits.map(outfit => (
                  <div key={outfit.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="text-2xl">
                      {outfit.items.top?.emoji || outfit.items.dress?.emoji || '👗'}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{outfit.name}</p>
                      <p className="text-xs text-gray-400">{outfit.date}</p>
                    </div>
                    <button
                      onClick={() => loadOutfit(outfit)}
                      className="px-2 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => deleteOutfit(outfit.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {savedOutfits.length === 0 && (
                  <p className="text-gray-400 text-sm text-center py-4">No saved outfits yet!</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Message Toast */}
        {showMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full font-bold shadow-xl animate-bounce z-50">
            {showMessage}
          </div>
        )}

        {/* Celebration Effect */}
        {showCelebration && (
          <div className="fixed inset-0 pointer-events-none z-40">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute text-3xl animate-fall"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `-10%`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  animationDuration: `${1 + Math.random() * 2}s`
                }}
              >
                {['🎉', '✨', '💖', '🌟', '💝', '🎀'][Math.floor(Math.random() * 6)]}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CSS for animation */}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .animate-fall {
          animation: fall linear forwards;
        }
      `}</style>
    </div>
  );
};

export default FashionDesigner;