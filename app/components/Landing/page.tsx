"use client";
import Image from "next/image";
import { Check } from "lucide-react";
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const Landing = () => {
    // eslint-disable-next-line prefer-const
    let css = "w-full items-center justify-between flex px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

    return (
        <div>
            <ul className={`${css} xs:flex-col sm:flex-col md:flex-row lg:flex-row xl:flex-row`}>
                <li className="flex text-gray-400 text-[14px]"><Check className="w-5 mr-2.5" /> <span className="text-black mr-1.5 font-bold">Official Revo Shop</span>over 1100 products online</li>
                <li className="flex text-gray-400 text-[14px]"><Check className="w-5 mr-2.5" /> <span className="text-black mr-1.5 font-bold">Free shipping and returns</span> for members</li>
                <li className="flex text-gray-400 text-[14px]"><Check className="w-5 mr-2.5" /> <span className="text-black mr-1.5 font-bold">Same-day dispatch</span> before 8pm (Mon-Fri)</li>
            </ul>
            <div className={css}>
                <Swiper
                    pagination={{
                    dynamicBullets: true,
                    }}
                    loop={true}
                    modules={[Pagination]}
                    className="mySwiper"
                >
                    <SwiperSlide className="w-full"><Image src="/slide1.jpg" alt="" className="w-full object-cover"  width={2000} height={2000} /></SwiperSlide>
                    <SwiperSlide className="w-full"><Image src="/slide2.jpg" alt="" className="w-full object-cover"  width={2000} height={2000} /></SwiperSlide>
                </Swiper>
            </div>
            <div className={`gap-2 md:flex-col xs:flex-col sm:flex-col lg:flex-row xl:flex-row 2xl:flex-row ${css}`}>
                <Image src="/banner-51.jpg" className="w-full cursor-pointer hover:opacity-[0.8] duration-300" alt="" width={2000} height={2000}/>
                <Image src="/banner-52.jpg" className="w-full cursor-pointer hover:opacity-[0.8] duration-300" alt="" width={2000} height={2000}/>
                <Image src="/banner-53.jpg" className="w-full cursor-pointer hover:opacity-[0.8] duration-300" alt="" width={2000} height={2000}/>
            </div>
        </div>
    )
};

export default Landing;