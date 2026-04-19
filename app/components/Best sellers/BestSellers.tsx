"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { products } from "@/app/data/products";
import ProductCard from "../Product Card/ProductCard";
import { Raleway } from "next/font/google";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
});


function BestSellers() {
    const [bestClick, setBestClick] = useState(true)
  return (
    <div className="w-full items-center justify-between flex flex-col px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-7 pb-7">

      <div className="relative mb-4 flex items-center gap-2">
        <h2 className={`uppercase pb-1 font-extrabold cursor-pointer ${raleway.className} ${bestClick ? "text-[#0f8db3]" : ""}`} onClick={() => setBestClick(true)}>Best Sellers</h2>
        <span className="text-[20px] text-gray-300">/</span>
        <h2 className={`uppercase pb-1 font-extrabold cursor-pointer ${raleway.className} ${!bestClick ? "text-[#0f8db3]" : ""}`}   onClick={() => setBestClick(false)}>New Arrivals</h2>
        <span className={`absolute w-32 h-0.75 top-full bg-[#0f8db3] ${bestClick ? "-left-1" : "-right-1"}`}></span>
      </div>
      <div className="flex w-full">
        <Swiper
          navigation
          loop={true}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  )
}

export default BestSellers