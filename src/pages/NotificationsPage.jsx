import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NotificationsPage = () => {
    const navigation = useNavigate();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'pickup',
      title: 'Pickup Completed',
      message: 'Your pickup order #ORD001 has been completed successfully. Payment of ₹96 will be processed within 24 hours.',
      time: '2 hours ago',
      isRead: false,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      id: 2,
      type: 'payment',
      title: 'Payment Processed',
      message: '₹137 has been transferred to your bank account ending in 1234. Transaction ID: TXN789456123',
      time: '1 day ago',
      isRead: false,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
      ),
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      id: 3,
      type: 'schedule',
      title: 'Pickup Reminder',
      message: 'Your pickup is scheduled for today between 2:00 PM - 3:00 PM. Please keep your materials ready.',
      time: '3 hours ago',
      isRead: true,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      id: 4,
      type: 'rates',
      title: 'Rate Update',
      message: 'Good news! Paper rates have increased by ₹2/kg. Current rate: ₹12/kg. Check updated rates now.',
      time: '1 day ago',
      isRead: true,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
        </svg>
      ),
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      id: 5,
      type: 'promotion',
      title: 'Special Offer',
      message: 'Earn extra ₹50 on your next pickup! Valid for orders above ₹200. Offer expires in 2 days.',
      time: '2 days ago',
      isRead: true,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      id: 6,
      type: 'system',
      title: 'App Update Available',
      message: 'Version 1.3.0 is now available with new features and improvements. Update now for better experience.',
      time: '3 days ago',
      isRead: true,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
      ),
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    },
    {
      id: 7,
      type: 'support',
      title: 'Support Response',
      message: 'Your query about pickup delay has been resolved. Our team has rescheduled your pickup for tomorrow.',
      time: '1 week ago',
      isRead: true,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      iconColor: 'text-gray-600',
      bgColor: 'bg-gray-100'
    }
  ]);

  const [selectedFilter, setSelectedFilter] = useState('all');

  const filterOptions = [
    { id: 'all', name: 'All', count: notifications.length },
    { id: 'unread', name: 'Unread', count: notifications.filter(n => !n.isRead).length },
    { id: 'pickup', name: 'Pickups', count: notifications.filter(n => n.type === 'pickup' || n.type === 'schedule').length },
    { id: 'payments', name: 'Payments', count: notifications.filter(n => n.type === 'payment').length }
  ];

  const filteredNotifications = () => {
    switch (selectedFilter) {
      case 'unread':
        return notifications.filter(n => !n.isRead);
      case 'pickup':
        return notifications.filter(n => n.type === 'pickup' || n.type === 'schedule');
      case 'payments':
        return notifications.filter(n => n.type === 'payment');
      default:
        return notifications;
    }
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const clearAllNotifications = () => {
    if (confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([]);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={()=>navigation(-1)}  className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-gray-600">{unreadCount} unread</p>
              )}
            </div>
          </div>
          
          {notifications.length > 0 && (
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-green-600 hover:text-green-700 text-sm font-semibold"
                >
                  Mark All Read
                </button>
              )}
              <button
                onClick={clearAllNotifications}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Filter Tabs */}
        {notifications.length > 0 && (
          <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
            <div className="flex space-x-1 overflow-x-auto">
              {filterOptions.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-4 py-2 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
                    selectedFilter === filter.id
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filter.name} {filter.count > 0 && `(${filter.count})`}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications().length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5-5V9a6 6 0 00-12 0v3l-5 5h5a3 3 0 006 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No notifications</h3>
              <p className="text-gray-600">
                {selectedFilter === 'all' 
                  ? "You're all caught up! New notifications will appear here."
                  : `No ${selectedFilter} notifications found.`
                }
              </p>
            </div>
          ) : (
            filteredNotifications().map((notification) => (
              <div
                key={notification.id}
                onClick={() => !notification.isRead && markAsRead(notification.id)}
                className={`bg-white rounded-2xl p-4 shadow-sm border transition-all cursor-pointer ${
                  notification.isRead 
                    ? 'border-gray-100' 
                    : 'border-green-200 bg-green-50 hover:shadow-md'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 ${notification.bgColor} rounded-lg flex items-center justify-center ${notification.iconColor} flex-shrink-0`}>
                    {notification.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`font-semibold ${notification.isRead ? 'text-gray-800' : 'text-gray-900'}`}>
                        {notification.title}
                      </h4>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                      )}
                    </div>
                    
                    <p className={`text-sm leading-relaxed mb-2 ${notification.isRead ? 'text-gray-600' : 'text-gray-700'}`}>
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-xs ${notification.isRead ? 'text-gray-500' : 'text-gray-600'}`}>
                        {notification.time}
                      </span>
                      
                      {!notification.isRead && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            markAsRead(notification.id);
                          }}
                          className="text-xs text-green-600 hover:text-green-700 font-medium"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Notification Settings */}
        {notifications.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Notification Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-800">Pickup Updates</div>
                  <div className="text-sm text-gray-600">Get notified about pickup status</div>
                </div>
                <div className="w-12 h-6 bg-green-500 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 transition-transform"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-800">Payment Alerts</div>
                  <div className="text-sm text-gray-600">Receive payment confirmations</div>
                </div>
                <div className="w-12 h-6 bg-green-500 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 transition-transform"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-800">Promotional Offers</div>
                  <div className="text-sm text-gray-600">Special offers and discounts</div>
                </div>
                <div className="w-12 h-6 bg-gray-300 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5 transition-transform"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pb-8"></div>
      </div>
    </div>
  );
};

export default NotificationsPage;
