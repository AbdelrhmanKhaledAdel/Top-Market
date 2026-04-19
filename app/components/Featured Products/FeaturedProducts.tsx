"use client";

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

function FeaturedProducts({title}: {title: string}) {
  return (
    <div className="w-full items-center justify-between flex flex-col px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-7 pb-7">

      <div className="relative mb-4">
        <h2 className={`uppercase pb-1 font-extrabold ${raleway.className}`}>{title}</h2>
        <span className={`absolute w-30 h-0.75 ${title == "Featured Products" ? "left-4" : "-left-4"} bg-[#0f8db3]`}></span>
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

export default FeaturedProducts;



