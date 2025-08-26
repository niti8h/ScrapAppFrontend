import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APP_NAME } from '../environment';
const WelcomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
    navigation = useNavigate();

  // Custom SVG Icons
  const ChevronRightIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );

  const ChevronLeftIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );

  const slides = [
    {
      id: 1,
      title: "Welcome to "+APP_NAME,
      subtitle: "Your Digital Scrap Collection Partner",
      description: "Turn your waste into cash with just a few taps. We make recycling easy and profitable.",
      icon: (
        <svg className="w-24 h-24 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      ),
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-100"
    },
    {
      id: 2,
      title: "Schedule Pickup",
      subtitle: "Book Collection at Your Convenience",
      description: "Schedule scrap pickup from your home or office. Choose date and time that works for you.",
      icon: (
        <svg className="w-24 h-24 mx-auto text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-100"
    },
    {
      id: 3,
      title: "Get Fair Prices",
      subtitle: "Transparent & Competitive Rates",
      description: "Get the best market rates for your recyclables. Track your earnings and payment history.",
      icon: (
        <svg className="w-24 h-24 mx-auto text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      bgColor: "bg-gradient-to-br from-yellow-50 to-orange-100"
    },
    {
      id: 4,
      title: "Help Environment",
      subtitle: "Make a Positive Impact",
      description: "Join thousands of users contributing to a cleaner environment through responsible recycling.",
      icon: (
        <svg className="w-24 h-24 mx-auto text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9a9 9 0 019 9m-9-9v9" />
        </svg>
      ),
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100"
    }
  ];

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches.clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
    if (isRightSwipe && currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleGetStarted = () => {
    // Navigate to your main app or login page
    console.log('Navigate to main app');
    localStorage.setItem('welcomeCompleted', 'true');
    navigation('/login'); 
  };

  return (
    <div className="p-2 md:p-4 lg:p-6 xl:p-8">
    <div className="h-screen  bg-white flex flex-col overflow-hidden">
      {/* Skip Button */}
      <div className="flex justify-end p-4">
        <button 
          onClick={handleGetStarted}
          className="text-gray-500 text-sm font-medium hover:text-gray-700 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Slides Container */}
      <div 
        className="flex-1 flex flex-col"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`flex-1 transition-all duration-300 ${
              index === currentSlide ? 'block' : 'hidden'
            }`}
          >
            <div className={`h-full px-6 py-8 ${slide.bgColor}`}>
              <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                {/* Icon */}
                <div className="bg-white rounded-full p-6 shadow-lg">
                  {slide.icon}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h1 className="text-3xl font-bold text-gray-800">
                    {slide.title}
                  </h1>
                  <h2 className="text-lg font-semibold text-gray-600">
                    {slide.subtitle}
                  </h2>
                  <p className="text-gray-600 text-base leading-relaxed max-w-sm px-4">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center space-x-2 py-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all duration-200 ${
              index === currentSlide
                ? 'bg-green-500 w-8'
                : 'bg-gray-300 w-3'
            }`}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="px-6 pb-8">
        <div className="flex items-center justify-between">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              currentSlide === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:bg-gray-100 active:bg-gray-200'
            }`}
          >
            <ChevronLeftIcon className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>

          {/* Next/Get Started Button */}
          <button
            onClick={currentSlide === slides.length - 1 ? handleGetStarted : nextSlide}
            className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            <span>
              {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
            </span>
            {currentSlide !== slides.length - 1 && (
              <ChevronRightIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default WelcomePage;
