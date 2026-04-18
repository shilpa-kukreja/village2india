"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/mainbanner';

function Slider() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const leftSwiperRef = useRef(null);
  const rightSwiperRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/all`);
      const activeBanners = response.data.banners
        .filter(banner => banner.status)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setBanners(activeBanners);
      setError(null);
    } catch (error) {
      console.error('Error fetching banners:', error);
      setError('Failed to load banners');
    } finally {
      setLoading(false);
    }
  };

  const handleLeftPrev = () => {
    if (leftSwiperRef.current) {
      leftSwiperRef.current.swiper.slidePrev();
    }
  };

  const handleLeftNext = () => {
    if (leftSwiperRef.current) {
      leftSwiperRef.current.swiper.slideNext();
    }
  };

  const handleRightPrev = () => {
    if (rightSwiperRef.current) {
      rightSwiperRef.current.swiper.slidePrev();
    }
  };

  const handleRightNext = () => {
    if (rightSwiperRef.current) {
      rightSwiperRef.current.swiper.slideNext();
    }
  };

  // Render loading state
  const renderLoading = () => (
    <div className="relative w-full">
      <div className="flex flex-col md:flex-row gap-4 p-4">
        <div className="w-full md:w-1/2 h-[300px] md:h-[500px] bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse rounded-lg">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
              <p className="text-gray-600">Loading left slider...</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-[300px] md:h-[500px] bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse rounded-lg">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
              <p className="text-gray-600">Loading right slider...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render error state
  const renderError = () => (
    <div className="relative w-full h-[400px] md:h-[600px] bg-gradient-to-r from-red-50 to-red-100">
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <svg className="w-12 h-12 text-red-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.98-.833-2.748 0L4.308 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Banners</h3>
        <p className="text-red-600 text-center mb-4">{error}</p>
        <button
          onClick={fetchBanners}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );

  // Render empty state
  const renderEmpty = () => (
    <div className="relative w-full h-[400px] md:h-[600px] bg-gradient-to-r from-blue-50 to-blue-100">
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <svg className="w-16 h-16 text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="text-xl font-medium text-blue-900 mb-2">No Banners Available</h3>
        <p className="text-blue-700 text-center max-w-md">
          No active banners found. Please add banners from the admin panel to display here.
        </p>
      </div>
    </div>
  );

  // Render navigation buttons for left slider
  const renderLeftNavigation = () => {
    if (banners.length <= 1) return null;

    return (
      <>
        <button
          onClick={handleLeftPrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110"
          aria-label="Previous slide (Left)"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={handleLeftNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110"
          aria-label="Next slide (Left)"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </>
    );
  };

  // Render navigation buttons for right slider
  const renderRightNavigation = () => {
    if (banners.length <= 1) return null;

    return (
      <>
        <button
          onClick={handleRightPrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110"
          aria-label="Previous slide (Right)"
        >
          <svg className="w-4 h-4 md:w-5 md:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={handleRightNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110"
          aria-label="Next slide (Right)"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </>
    );
  };

  // Split banners into two arrays for left and right sliders
  const getSplitBanners = () => {
    if (banners.length === 0) return { leftBanners: [], rightBanners: [] };
    // Split banners into two groups

    const leftBanners = [];
    const rightBanners = [];

    banners.forEach((banner, index) => {
      if (banner.type === 'left') {
        leftBanners.push(banner);
      } else {
        rightBanners.push(banner);
      }
    });
    
    return { leftBanners, rightBanners };
  };

  const { leftBanners, rightBanners } = getSplitBanners();

  // Render the double sliders
  const renderDoubleSlider = () => (
    <div className="w-full  mt-4  ">
      <div className="grid grid-cols-1 md:grid-cols-2  container mx-auto  gap-4 md:flex-row" style={{boxSizing: 'border-box'}}>
        {/* Left Slider */}
        <div className="w-full    relative group">
       
          <Swiper
            ref={leftSwiperRef}
            spaceBetween={0}
            slidesPerView={1}
            loop={leftBanners.length > 1}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
              renderBullet: function (index, className) {
                return `<span class="${className} !w-2.5 !h-2.5 bg-white/70 hover:bg-white transition-all duration-300"></span>`;
              },
            }}
            navigation={false}
            effect="fade"
            fadeEffect={{
              crossFade: true
            }}
            speed={800}
            modules={[Autoplay, Pagination, Navigation, EffectFade]}
            className="h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-lg"
          >
            {leftBanners.map((banner, index) => (
              <SwiperSlide key={`left-${banner._id}-${index}`} className="relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                <img 
                  src={`${API_URL.replace('/api/mainbanner', '')}${banner.image}`}
                  alt={`Banner ${banner._id}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI2MDAiIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjRjBGMEYwIi8+CjxwYXRoIGQ9Ik00MDAgMzAwTDYwMCAzMDAiIHN0cm9rZT0iI0NDQyIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxwYXRoIGQ9Ik01MDAgMjAwTDUwMCA0MDAiIHN0cm9rZT0iI0NDQyIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjx0ZXh0IHg9IjUwMCIgeT0iNTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM4ODgiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkJhbm5lciBJbWFnZTwvdGV4dD4KPC9zdmc+';
                  }}
                />
           
              </SwiperSlide>
            ))}
          </Swiper>
          {renderLeftNavigation()}
        </div>

        {/* Right Slider */}
        <div className="w-full  relative group">
          
          <Swiper
            ref={rightSwiperRef}
            spaceBetween={0}
            slidesPerView={1}
            loop={rightBanners.length > 1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
              renderBullet: function (index, className) {
                return `<span class="${className} !w-2.5 !h-2.5 bg-white/70 hover:bg-white transition-all duration-300"></span>`;
              },
            }}
            navigation={false}
            effect="fade"
            fadeEffect={{
              crossFade: true
            }}
            speed={800}
            modules={[Autoplay, Pagination, Navigation, EffectFade]}
            className="h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-lg"
          >
            {rightBanners.map((banner, index) => (
              <SwiperSlide key={`right-${banner._id}-${index}`} className="relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                <img 
                  src={`${API_URL.replace('/api/mainbanner', '')}${banner.image}`}
                  alt={`Banner ${banner._id}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI2MDAiIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjRjBGMEYwIi8+CjxwYXRoIGQ9Ik00MDAgMzAwTDYwMCAzMDAiIHN0cm9rZT0iI0NDQyIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxwYXRoIGQ9Ik01MDAgMjAwTDUwMCA0MDAiIHN0cm9rZT0iI0NDQyIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjx0ZXh0IHg9IjUwMCIgeT0iNTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM4ODgiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkJhbm5lciBJbWFnZTwvdGV4dD4KPC9zdmc+';
                  }}
                />
             
              </SwiperSlide>
            ))}
          </Swiper>
          {renderRightNavigation()}
        </div>
      </div>
    </div>
  );

  // Main component rendering logic
  if (!isMounted) {
    return (
      <div className="relative w-full">
        <div className="flex flex-col md:flex-row gap-4 p-4">
          <div className="w-full md:w-1/2 h-[300px] md:h-[500px] bg-gray-200 animate-pulse rounded-lg"></div>
          <div className="w-full md:w-1/2 h-[300px] md:h-[500px] bg-gray-200 animate-pulse rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (loading) return renderLoading();
  if (error) return renderError();
  if (banners.length === 0) return renderEmpty();
  
  return renderDoubleSlider();
}

export default Slider;