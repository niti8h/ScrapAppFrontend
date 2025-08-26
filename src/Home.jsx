import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
const navigation = useNavigate();
  // Sample data
  const todayRates = [
    { name: 'Paper', price: '₹12/kg', change: '+2', trend: 'up' },
    { name: 'Plastic', price: '₹18/kg', change: '+5', trend: 'up' },
    { name: 'Metal', price: '₹35/kg', change: '-3', trend: 'down' },
    { name: 'Glass', price: '₹8/kg', change: '0', trend: 'same' }
  ];

  const recentOrders = [
    {
      id: 'ORD001',
      date: '2 hours ago',
      items: 'Paper: 5kg, Plastic: 2kg',
      amount: '₹180',
      status: 'completed'
    },
    {
      id: 'ORD002', 
      date: '1 day ago',
      items: 'Metal: 3kg, Glass: 4kg',
      amount: '₹137',
      status: 'completed'
    },
    {
      id: 'ORD003',
      date: '3 days ago',
      items: 'Paper: 8kg',
      amount: '₹96',
      status: 'pending'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 px-4 py-8 text-white">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">Good Evening, Nitish! 👋</h1>
          <p className="text-green-100">Ready to turn your scrap into cash?</p>
        </div>
        
        {/* Quick Schedule Button */}
        <button onClick={()=>navigation('/user/schedule')}  className="bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 text-black px-6 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 hover:bg-opacity-30 transition-all w-full shadow-lg">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Schedule New Pickup</span>
        </button>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="px-4 -mt-6 relative z-10 mb-8">
        <div className="grid grid-cols-1 gap-4">
          {/* Total Earnings Card */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500 mb-1">Total Earnings</div>
                  <div className="text-4xl font-bold text-gray-900">₹5,240</div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 bg-green-50 px-3 py-1 rounded-full">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="text-sm font-semibold text-green-700">+18.2%</span>
                </div>
                <div className="text-xs text-gray-500 mt-2">vs last month</div>
              </div>
            </div>
            
            {/* Sub stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">23</div>
                <div className="text-xs text-gray-500">Orders</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">127kg</div>
                <div className="text-xs text-gray-500">Recycled</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">₹227</div>
                <div className="text-xs text-gray-500">Avg. Order</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New User Welcome Banner */}
      <div className="px-4 mb-8">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-xl mb-2">Ready to Get Started?</h3>
              <p className="text-sm opacity-90 mb-4">Turn your household waste into instant cash with just one tap!</p>
              <button onClick={()=>navigation('/user/schedule')} className="bg-white text-emerald-600 px-5 py-2 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors shadow-sm">
                Start Selling
              </button>
            </div>
            <div className="text-5xl">💰</div>
          </div>
        </div>
      </div>

      {/* Today's Rates */}
      <div className="px-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Today's Rates</h2>
          <button onClick={()=>navigation('/user/rates')} className="text-green-600 text-sm font-semibold bg-green-50 px-3 py-1 rounded-full">View All</button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {todayRates.map((rate, index) => (
            <div key={index} className={`flex items-center justify-between p-5 ${index !== todayRates.length - 1 ? 'border-b border-gray-50' : ''}`}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-600">{rate.name.substring(0, 2).toUpperCase()}</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-800 mb-1">{rate.name}</div>
                  <div className="text-lg font-bold text-gray-900">{rate.price}</div>
                </div>
              </div>
              
              <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${
                rate.trend === 'up' ? 'bg-green-100 text-green-700' :
                rate.trend === 'down' ? 'bg-red-100 text-red-700' :
                'bg-gray-100 text-gray-600'
              }`}>
                {rate.trend === 'up' && (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                )}
                {rate.trend === 'down' && (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                  </svg>
                )}
                <span>{rate.change !== '0' ? rate.change : '0'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="px-4 mb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
          <button onClick={()=>navigation('/user/orders')} className="text-green-600 text-sm font-semibold bg-green-50 px-3 py-1 rounded-full">View All</button>
        </div>
        
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${
                    order.status === 'completed' ? 'bg-green-500' : 
                    order.status === 'pending' ? 'bg-yellow-500' : 'bg-gray-400'
                  }`}></div>
                  <span className="font-semibold text-gray-800">Order #{order.id}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900 text-lg">{order.amount}</div>
                  <div className="text-xs text-gray-500">{order.date}</div>
                </div>
              </div>
              <div className="text-sm text-gray-600 mb-3">{order.items}</div>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  order.status === 'completed' ? 'bg-green-100 text-green-700' :
                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
                <button className="text-green-600 text-sm font-semibold">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
