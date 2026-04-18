"use client";

import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { AppContext } from "../context/AppContext";
import {
  FiHeart,
  FiShoppingCart,
  FiClock,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Import required modules
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const NewArrivals = () => {
  const { products, addToCart, toggleWishlist, isInWishlist } =
    useContext(AppContext);
  const [newArrivals, setNewArrivals] = useState([]);
  const [imageLoadStates, setImageLoadStates] = useState({});
  const [addedToCartStates, setAddedToCartStates] = useState({});

  // Filter new arrivals
  useEffect(() => {
    if (!products || products.length === 0) return;

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const filtered = products
      .filter((product) => {
        const productDate = new Date(
          product.createdAt || product.updatedAt || 0,
        );
        return productDate >= thirtyDaysAgo;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || a.updatedAt || 0);
        const dateB = new Date(b.createdAt || b.updatedAt || 0);
        return dateB - dateA;
      })
      .slice(0, 12);

    setNewArrivals(filtered);

    const initialLoadStates = {};
    const initialCartStates = {};
    filtered.forEach((item) => {
      initialLoadStates[item._id] = false;
      initialCartStates[item._id] = false;
    });
    setImageLoadStates(initialLoadStates);
    setAddedToCartStates(initialCartStates);
  }, [products]);

  const handleImageLoad = (productId) => {
    setImageLoadStates((prev) => ({
      ...prev,
      [productId]: true,
    }));
  };

  const handleImageError = (productId) => {
    setImageLoadStates((prev) => ({
      ...prev,
      [productId]: "error",
    }));
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.discountPrice || product.price, 1);

    setAddedToCartStates((prev) => ({
      ...prev,
      [product._id]: true,
    }));

    setTimeout(() => {
      setAddedToCartStates((prev) => ({
        ...prev,
        [product._id]: false,
      }));
    }, 1000);
  };

  const handleToggleWishlist = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (newArrivals.length === 0) return null;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-16 py-8 sm:py-12" id="arrivals">
      
      {/* Section Header */}
      <div className="relative mb-8 sm:mb-10">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            New <span className="text-[#a0603f]">Arrivals</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Fresh products just added to our collection
          </p>
        </div>
  
        <Link
          href="/all-products"
          className="absolute top-0 right-0 text-[#a0603f] font-medium text-sm sm:text-base flex items-center"
        >
          View All
          <svg
            className="w-4 h-4 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
  
      {/* Swiper */}
      <div className=" relative ">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          navigation={{
            nextEl: ".swiper-button-next-new",
            prevEl: ".swiper-button-prev-new",
          }}
          pagination={{
            clickable: true,
            el: ".swiper-pagination-new",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            480: { slidesPerView: 2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1400: { slidesPerView: 4 },
            1536: { slidesPerView: 5 },
          }}
        >
          {newArrivals.map((product) => {
            const hasDiscount =
              product.discountPrice && product.discountPrice < product.price;
  
            const isWishlisted = isInWishlist(product._id);
            const imageState = imageLoadStates[product._id];
            const displayPrice = product.discountPrice || product.price;
            const addedToCart = addedToCartStates[product._id] || false;
  
            return (
              <SwiperSlide key={product._id}>
                
                {/* CARD */}
                <div className="bg-white rounded-tl-full rounded-tr-full shadow-md transition-all duration-300 border border-[#a35a36] overflow-hidden group hover:border-[#a35a36] transform h-full">
  
                  {/* IMAGE */}
                  <div className="relative overflow-hidden">
                    <Link href={`/product/${product.slug}`}>
                      <div className={`w-full aspect-square bg-gray-100 ${!imageState ? "animate-pulse" : ""}`}>
                        {imageState !== "error" ? (
                          <img
                            src={`http://localhost:5000${product.thumbImg}`}
                            className={`w-full h-full object-cover transition-all duration-500 ${
                              imageState === true ? "opacity-100" : "opacity-0"
                            } group-hover:scale-105`}
                            alt={product.name}
                            onLoad={() => handleImageLoad(product._id)}
                            onError={() => handleImageError(product._id)}
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                            <FiShoppingCart size={32} className="text-gray-400" />
                          </div>
                        )}
                      </div>
                    </Link>
  
                    {/* Blur curve */}
                    <div className="absolute bottom-[-40px] left-[-10%] w-[120%] h-20 bg-white blur-md"></div>
  
                    {/* Wishlist TOP LEFT */}
                    <button
                      onClick={(e) => handleToggleWishlist(product, e)}
                      className={`absolute top-3 left-3 p-2 rounded-full z-10 ${
                        isWishlisted
                          ? "bg-red-500 text-white"
                          : "bg-white text-gray-600"
                      }`}
                    >
                      <FiHeart
                        size={14}
                        className={isWishlisted ? "fill-current" : ""}
                      />
                    </button>
  
                    {/* Stock */}
                    {product.stock < 10 && product.stock > 0 && (
                      <div className="absolute top-3 right-3 bg-orange-500 text-white px-2 py-1 rounded text-xs">
                        Only {product.stock} left
                      </div>
                    )}
  
                    {product.stock === 0 && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                          Out of Stock
                        </span>
                      </div>
                    )}
                  </div>
  
                  {/* CONTENT */}
                  <div className="p-4 text-center flex-grow flex flex-col justify-between">
  
                    <div>
                      <Link href={`/product/${product.slug}`}>
                        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem] text-lg group-hover:text-[#a0603f]">
                          {product.name}
                        </h3>
                      </Link>
  
                      {product.pack && (
                        <p className="text-xs text-gray-500 mb-2">
                          Pack: {product.pack}
                        </p>
                      )}
  
                      {/* PRICE */}
                      <div className="relative flex justify-center mb-3">
                        <div className="flex items-center gap-2 bg-black px-4 py-1 rounded-full z-10">
                          <span className="text-sm font-bold text-white">
                            ₹{displayPrice?.toLocaleString()}
                          </span>
                          {hasDiscount && (
                            <span className="text-xs text-gray-300 line-through">
                              ₹{product.price?.toLocaleString()}
                            </span>
                          )}
                        </div>
  
                        <div className="absolute w-full border border-[#a0603f] top-1/2 -translate-y-1/2"></div>
                      </div>
                    </div>
  
                    {/* KEEP YOUR ORIGINAL BUTTONS */}
                    <div className="mt-auto">
                      <div className="flex space-x-2">
                        <button
                          onClick={(e) => handleAddToCart(product, e)}
                          disabled={product.stock === 0 || addedToCart}
                          className={`flex-1 py-3 rounded-lg font-medium flex items-center justify-center gap-2 text-sm ${
                            product.stock === 0
                              ? "bg-gray-400 text-white"
                              : addedToCart
                              ? "bg-[#7c3c1c] text-white"
                              : "bg-[#a0603f] text-white hover:bg-[#7e3f1f]"
                          }`}
                        >
                          {product.stock === 0 ? (
                            "Out of Stock"
                          ) : addedToCart ? (
                            <>
                              <FiCheck size={18} />
                              Added
                            </>
                          ) : (
                            "Add to Cart"
                          )}
                        </button>
  
                        <button
                          onClick={(e) => handleToggleWishlist(product, e)}
                          className={`px-4 border rounded-lg ${
                            isWishlisted
                              ? "border-red-500 text-red-600 bg-red-50"
                              : "border-gray-300 hover:border-[#884828]"
                          }`}
                        >
                          <FiHeart
                            size={18}
                            className={isWishlisted ? "fill-current" : ""}
                          />
                        </button>
                      </div>
                    </div>
  
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
  
        {/* NAVIGATION */}
       {/* Custom Navigation Buttons */}
<div className="swiper-button-prev-new hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg items-center justify-center cursor-pointer hover:bg-[#743c20] hover:text-white transition-all duration-300">
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 19l-7-7 7-7"
    />
  </svg>
</div>

<div className="swiper-button-next-new hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg items-center justify-center cursor-pointer hover:bg-[#743c20] hover:text-white transition-all duration-300">
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 5l7 7-7 7"
    />
  </svg>
</div>
  
        <div className="swiper-pagination-new flex justify-center mt-6 lg:hidden"></div>
      </div>
    </div>
  );
};

export default NewArrivals;
