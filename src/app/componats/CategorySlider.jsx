"use client";

import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';

// CategoryCard component - defined in the same file
function CategoryCard({ category }) {
  return (
    <Link href={`/category/${category.slug}`}>
      <div className=" rounded-md  transition-all duration-300 group cursor-pointer   h-full ">
        <div className="relative ">
          <img
            src={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}${category.image}`}
            alt={category.name}
            className="w-full h-full aspect-square border border-gray-400 object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            
          />
          {/* <div className={`absolute inset-0 bg-gradient-to-br ${category.color || 'from-blue-500 to-green-500'} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div> */}
        </div>
        <div className="px-3 py-2">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#9b512b] text-center transition-colors duration-200">
            {category.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}

function CategorySlider({ categories = [] }) {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    // Loading skeleton for client-side hydration
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="bg-white shadow-sm  h-full animate-pulse">
            <div className=" bg-gray-300 rounded-full"></div>
            {/* <div className="p-3">
              <div className="h-6 bg-gray-300 rounded mb-2"></div>
            </div> */}
          </div>
        ))}
      </div>
    );
  }

  // If no categories on client (shouldn't happen)
  if (categories.length === 0) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="bg-white rounded-md shadow-sm border border-gray-200 p-4 text-center">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
            <h3 className="mt-3 text-lg font-medium text-gray-900">No Category</h3>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      {/* Desktop Swiper */}
      <div className="hidden lg:block">
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: '.category-next',
            prevEl: '.category-prev',
          }}
          spaceBetween={24}
          slidesPerView={6}
          loop={categories.length >= 6}
          breakpoints={{
            320: {
              slidesPerView: 2,
            },
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 6,
            },
            1280: {
              slidesPerView: 8,
              spaceBetween : 40
            },

          }}
          className="category-swiper"
        >
          {categories.map((category) => (
            <SwiperSlide key={category._id}>
              <CategoryCard category={category} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Mobile/Tablet Grid (no swiper) */}
      <div className="lg:hidden grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.slice(0, 6).map((category) => (
          <CategoryCard key={category._id} category={category} />
        ))}
      </div>

      {/* Custom Swiper Styles */}
      <style jsx global>{`
        .category-swiper {
          padding: 8px 4px 24px 4px;
        }
        
        .swiper-slide {
          height: auto;
        }
        
        .swiper-button-disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
      `}</style>
    </>
  );
}

export default CategorySlider;