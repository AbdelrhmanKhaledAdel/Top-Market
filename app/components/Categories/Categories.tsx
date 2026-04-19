"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { Raleway } from "next/font/google";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
});


function Categories() {
    const cards = [
        {
            id: crypto.randomUUID(),
            title: "Houseware",
            img: "/banner-56.jpg"
        },
        {
            id: crypto.randomUUID(),
            title: "Imac",
            img: "/banner-57.jpg"
        },
        {
            id: crypto.randomUUID(),
            title: "Smartwatch",
            img: "/banner-58.jpg"
        },
        {
            id: crypto.randomUUID(),
            title: "Smartphone",
            img: "/banner-59.jpg"
        },
    ]

  return (
    <div className="w-full items-center relative justify-between flex flex-col px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-7 pb-7">
        <span className="bg-[url('/bg-featured.jpg')] absolute top-1.5 bg-no-repeat bg-cover h-70 w-full"></span>
        <div className="relative mb-4">
            <h2 className="uppercase pb-1 font-extrabold">Featured Categories</h2>
            <span className="absolute w-30 h-0.75 left-4 bg-[#0f8db3]"></span>
        </div>
        <div className="flex w-full mt-16">
            <Swiper
            navigation
            breakpoints={{
                320: { slidesPerView: 1 },
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
            }}
            loop={true}
            className="w-full"
            >
                {
                    cards.map((card) => (
                        <SwiperSlide key={card.id}>
                            <div className="border-30 border-white">
                                <Image src={card.img} className="w-full cursor-pointer" alt="" width={2000} height={2000} />
                                <div className="p-4 shadow-md cursor-pointer hover:bg-black hover:text-white duration-300 font-semibold">
                                    <h2 className={`${raleway.className} text-[18px] text-center`}>{card.title}</h2>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))
                }
                
            </Swiper>
        </div>
    </div>
  )
}

export default Categories