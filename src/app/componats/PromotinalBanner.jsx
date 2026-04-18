import React from "react";
import Link from "next/link";

async function fetchPromotionalBanners() {
  try {
    // Use relative URL or environment variable for server-side fetching
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/promotionalbanner/all`,
      { cache: "no-store" }, // or revalidate for ISR
    );

    if (!response.ok) {
      throw new Error("Failed to fetch banners");
    }

    const data = await response.json();
    const activeBanners =
      data.promotionalbanners?.filter((b) => b.status) || [];
    return activeBanners.slice(0, 3);
  } catch (error) {
    console.error("Error fetching promotional banners:", error);
    return [];
  }
}

async function PromotionalBanner() {
  const banners = await fetchPromotionalBanners();

  if (banners.length === 0) {
    return null;
  }

  return (
    <div className="sm:py-12 py-6 ">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-10 grid-cols-1 gap-4">
          {/* Main Banner */}
          {banners.length > 0 && (
            <div className="lg:col-span-6 sm:h-180 relative group overflow-hidden rounded-xl shadow-lg cursor-pointer">
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${banners[0].image}`}
                className="w-full sm:h-200 object-cover transition-transform duration-500 group-hover:scale-110"
                alt="Promotional Banner 1"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center p-8">
                <div className="text-white">
                  <h2 className="text-2xl lg:text-3xl font-bold mb-2">
                    Special Offer
                  </h2>
                  <p className="text-sm lg:text-base mb-4">
                    Discover our latest collection
                  </p>
                  <Link
                    href="/all-products"
                    className="inline-block bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200 transition"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Right Side Banners */}
          <div className="lg:col-span-4">
            <div className="grid grid-rows-2 gap-4 sm:h-180">
              {/* Banner 2 */}
              {banners.length > 1 ? (
                <Link href="#category"><div className="relative group overflow-hidden rounded-xl shadow-lg cursor-pointer">
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${banners[1].image}`}
                    className="w-full sm:h-100 object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="Promotional Banner 2"
                  />

                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">
                      New Collection
                    </span>
                  </div>
                </div></Link>
                
              ) : (
                <div className="w-full h-full rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-100">
                  <span className="text-gray-400">No Banner</span>
                </div>
              )}

              {/* Banner 3 */}
              {banners.length > 2 ? (
                <Link href="#arrivals"><div className="relative group overflow-hidden rounded-xl shadow-lg cursor-pointer sm:h-76 sm:mt-12">
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}${banners[2].image}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="Promotional Banner 3"
                  />

                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">
                      New Arrivals
                    </span>
                  </div>
                </div></Link>
                
              ) : (
                <div className="w-full h-full min-h-32 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-100">
                  <span className="text-gray-400">No Banner</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PromotionalBanner;
