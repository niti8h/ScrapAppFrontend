import React, { useState } from 'react';
import { useNavigate, useNavigation } from 'react-router-dom';

const SchedulePage = () => {
    const navigation = useNavigate();
  // State variables for form inputs
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [itemQuantities, setItemQuantities] = useState({});
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Available time slots
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  // Scrap items
  const scrapItems = [
    {
      id: 'paper',
      name: 'Paper',
      icon: '📄',
      rate: 12,
      rateText: '₹12/kg',
      examples: 'Newspaper, Books, Cardboard'
    },
    {
      id: 'plastic',
      name: 'Plastic',
      icon: '🥤',
      rate: 18,
      rateText: '₹18/kg',
      examples: 'Bottles, Containers, Bags'
    },
    {
      id: 'metal',
      name: 'Metal',
      icon: '🔧',
      rate: 35,
      rateText: '₹35/kg',
      examples: 'Iron, Steel, Aluminum'
    },
    {
      id: 'glass',
      name: 'Glass',
      icon: '🍶',
      rate: 8,
      rateText: '₹8/kg',
      examples: 'Bottles, Jars, Windows'
    },
    {
      id: 'electronics',
      name: 'Electronics',
      icon: '📱',
      rate: 25,
      rateText: '₹25/kg',
      examples: 'Phones, Cables, Appliances'
    },
    {
      id: 'other',
      name: 'Other',
      icon: '📦',
      rate: 15,
      rateText: '₹15/kg',
      examples: 'Mixed Items'
    }
  ];

  const handleItemToggle = (itemId) => {
    setSelectedItems(prev => {
      if (prev.includes(itemId)) {
        // Remove item and its quantity
        const newItems = prev.filter(id => id !== itemId);
        const newQuantities = { ...itemQuantities };
        delete newQuantities[itemId];
        setItemQuantities(newQuantities);
        return newItems;
      } else {
        // Add item with default quantity
        setItemQuantities(prev => ({ ...prev, [itemId]: 1 }));
        return [...prev, itemId];
      }
    });
  };

  const incrementQuantity = (itemId) => {
    setItemQuantities(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 0.5
    }));
  };

  const decrementQuantity = (itemId) => {
    setItemQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0.5, (prev[itemId] || 0) - 0.5)
    }));
  };

  const handleQuantityChange = (itemId, quantity) => {
    const numValue = parseFloat(quantity) || 0;
    if (numValue >= 0) {
      setItemQuantities(prev => ({
        ...prev,
        [itemId]: numValue
      }));
    }
  };

  // Calculate estimated earnings
  const calculateEstimatedEarnings = () => {
    let total = 0;
    selectedItems.forEach(itemId => {
      const item = scrapItems.find(s => s.id === itemId);
      const quantity = parseFloat(itemQuantities[itemId]) || 0;
      if (item && quantity > 0) {
        total += item.rate * quantity;
      }
    });
    return total;
  };

  const handleSchedule = () => {
    const hasValidQuantities = selectedItems.every(itemId => 
      itemQuantities[itemId] && parseFloat(itemQuantities[itemId]) > 0
    );

    if (!selectedDate || !selectedTime || selectedItems.length === 0 || !address || !hasValidQuantities) {
      alert('Please fill in all required fields including quantities');
      return;
    }
    
    alert('Pickup scheduled successfully! We will contact you soon.');
    // Handle form submission
  };

  // Generate next 7 days for date selection
  const getNextDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        }),
        isToday: i === 0
      });
    }
    return days;
  };

  const estimatedEarnings = calculateEstimatedEarnings();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4 flex items-center space-x-4">
          <button onClick={()=>navigation(-1)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-800">Schedule Pickup</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Select Items */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">What are you selling?</h2>
          <div className="grid grid-cols-2 gap-3">
            {scrapItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemToggle(item.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedItems.includes(item.id)
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-semibold text-gray-800 text-sm mb-1">{item.name}</div>
                  <div className="text-xs text-green-600 font-semibold mb-1">{item.rateText}</div>
                  <div className="text-xs text-gray-500 leading-tight">{item.examples}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Input with Integrated Plus/Minus */}
        {selectedItems.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">How many kilos?</h2>
            <div className="space-y-4">
              {selectedItems.map((itemId) => {
                const item = scrapItems.find(s => s.id === itemId);
                const quantity = itemQuantities[itemId] || 1;
                return (
                  <div key={itemId} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <div className="font-semibold text-gray-800">{item.name}</div>
                        <div className="text-sm text-green-600">{item.rateText}</div>
                      </div>
                    </div>
                    
                    {/* Integrated Input with Plus/Minus */}
                    <div className="flex items-center bg-white border border-gray-300 rounded-lg overflow-hidden w-24">
                      <button
                        onClick={() => decrementQuantity(itemId)}
                        className="px-2 py-2 hover:bg-red-50 hover:text-red-600 transition-all flex items-center justify-center"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" />
                        </svg>
                      </button>
                      
                      <div className="flex-1 text-center">
                        <input
                        style={{marginRight: '-13px'}}
                          type="number"
                          value={quantity}
                          onChange={(e) => handleQuantityChange(itemId, e.target.value)}
                          className="w-full text-center font-semibold text-gray-800 bg-transparent outline-none text-xs py-1"
                          min="0.5"
                          step="0.5"
                        />
                        <div className="text-xs text-gray-500 leading-none">kg</div>
                      </div>

                      <button
                        onClick={() => incrementQuantity(itemId)}
                        className="px-2 py-2 hover:bg-green-50 hover:text-green-600 transition-all flex items-center justify-center"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v12m6-6H6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Select Date */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Pick a date</h2>
          <div className="grid grid-cols-3 gap-3">
            {getNextDays().map((day) => (
              <button
                key={day.value}
                onClick={() => setSelectedDate(day.value)}
                className={`p-3 rounded-xl border-2 transition-all text-center ${
                  selectedDate === day.value
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="text-sm font-semibold text-gray-800">{day.label}</div>
                {day.isToday && (
                  <div className="text-xs text-green-600 font-semibold mt-1">Today</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Select Time */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Choose time</h2>
          <div className="grid grid-cols-2 gap-3">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  selectedTime === time
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="text-sm font-semibold text-gray-800 text-center">{time}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Pickup address</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Address *
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your complete address with landmarks"
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-base resize-none"
              />
            </div>
            
            <button className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-semibold">Use Current Location</span>
            </button>
          </div>
        </div>

        {/* Contact Details */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Contact details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-500 text-base">+91</span>
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter your phone number"
                  maxLength="10"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-base"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Instructions (Optional)
              </label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Any specific instructions for our pickup agent..."
                rows="2"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-base resize-none"
              />
            </div>
          </div>
        </div>

        {/* Estimated Earnings */}
        {selectedItems.length > 0 && estimatedEarnings > 0 && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg mb-1">Estimated Earnings</h3>
                <p className="text-green-100 text-sm mb-2">Based on current rates & quantities</p>
                <div className="text-3xl font-bold">₹{estimatedEarnings.toFixed(0)}</div>
              </div>
              <div className="text-4xl">💰</div>
            </div>
          </div>
        )}

        {/* Schedule Button */}
        <div className="pb-8">
          <button
            onClick={handleSchedule}
            disabled={!selectedDate || !selectedTime || selectedItems.length === 0 || !address || estimatedEarnings === 0}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:scale-100 shadow-lg"
          >
            Schedule Pickup
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;
