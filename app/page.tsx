"use client";
import Image from "next/image";
import FeaturedProducts from "./components/Featured Products/FeaturedProducts";
import Landing from "./components/Landing/page";
import BestSellers from "./components/Best sellers/BestSellers";
import Categories from "./components/Categories/Categories";
import { Raleway } from "next/font/google";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { BookText, Eye, MessageCircleMore } from "lucide-react";
import Newsletter from "./components/newsletter/Newsletter";

  const raleway = Raleway({
    subsets: ["latin"],
    weight: ["400", "700"],
  });

  const cards = [
    {
      id: crypto.randomUUID(),
      title: "Donec tellus Nulla lorem",
      month: 10,
      img: "/11.jpg"
    },
    {
      id: crypto.randomUUID(),
      title: "Biten demonstraverunt lector",
      month: 10,
      img: "/2.jpg"
    },
    {
      id: crypto.randomUUID(),
      title: "Commodo laoreet semper",
      month: 10,
      img: "/10.jpg"
    },
    {
      id: crypto.randomUUID(),
      title: "Donec massa pellentesque",
      month: 10,
      img: "/8.jpg"
    },
  ];
  const brands = [
    {
      id: crypto.randomUUID(),
      img: "/brand-1.png"
    },
     {
      id: crypto.randomUUID(),
      img: "/brand-2.png"
    },
     {
      id: crypto.randomUUID(),
      img: "/brand-3.png"
    },
     {
      id: crypto.randomUUID(),
      img: "/brand-4.png"
    },
     {
      id: crypto.randomUUID(),
      img: "/brand-5.png"
    },
     {
      id: crypto.randomUUID(),
      img: "/brand-6.png"
    },
  ]

export default function Home() {

   
  return (
    <main>
      <Landing />
      <BestSellers />
      <div className="flex gap-2.5 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 xs:flex-col sm:flex-col md:flex-col lg:flex-row xl:flex-row 2xl:flex-row pt-2 pb-2">
        <Image src="/banner-54.jpg" className="w-full cursor-pointer hover:opacity-[0.8] rounded-md duration-300" alt="" width={2000} height={2000} />
        <Image src="/banner-55.jpg" className="w-full cursor-pointer hover:opacity-[0.8] rounded-md duration-300" alt="" width={2000} height={2000} />
      </div>
      <FeaturedProducts title="Featured Products" />
      <Categories />
      <FeaturedProducts title="Top Rating" />
      <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-7 pb-7">
        <Image src="/h5-img-9.jpg" className="w-full cursor-pointer hover:opacity-[0.8] rounded-md duration-300" alt="" width={2000} height={2000} />
      </div>
      <div className="md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-7 pb-7 relative">
          <div className="mb-4 flex justify-center">
              <h2 className={`uppercase pb-1 font-extrabold text-[20px] ${raleway.className}`}>from our blog</h2>
          </div>
          <div className="flex mt-16">
              <Swiper
              navigation
              breakpoints={{
                  320: { slidesPerView: 1 },
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
              }}
              loop={true}
              spaceBetween={30}
              className="w-full"
              >
              {
                  cards.map((card) => (
                  <SwiperSlide key={card.id}>
                      <div className="pl-2 pr-2">
                        <div className="">
                            <Image src={card.img} className="w-full cursor-pointer" alt="" width={2000} height={2000} />
                        </div>
                        <Link href=""><h3 className="pt-2.5 pb-2.5 font-semibold hover:text-[#0f8db3] duration-300">{card.title}</h3></Link>
                        <ul className="flex items-center gap-2">
                            <li className="flex items-center text-[14px] gap-0.5 text-[#999]">
                                <BookText size={14} />
                                <span>Ytcdemo</span>
                            </li>
                            <li className="flex items-center text-[14px] gap-0.5 text-[#999]">
                                <MessageCircleMore size={14} />
                                <span>0 Comment</span>
                            </li>
                            <li className="flex items-center text-[14px] gap-0.5 text-[#999]">
                                <Eye size={14} />
                                <span>1 View</span>
                            </li>
                        </ul>
                        <p className="mt-3 pt-3 border-t border-t-gray-300">
                            <Link href="" className="text-[#0f8db3] text-[14px] hover:text-[0c6d8a] duration-300">Read More</Link>
                        </p>
                        <div className="absolute top-0 left-0 flex flex-col w-23 aspect-square [clip-path:polygon(0_0,100%_0,0_100%)] bg-white">
                            <span className="text-[#909090] text-[24px] font-bold">{card.month}</span>
                            <span className="text-[#909090]">NOV</span>
                        </div>
                      </div>
                  </SwiperSlide>
                  ))
              }
              
              </Swiper>
          </div>
      </div>
      <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-7 pb-7">
          <div className="border border-gray-200 rounded-md w-full p-2.5">
            <Swiper
              navigation
              breakpoints={{
                  320: { slidesPerView: 2 },
                  640: { slidesPerView: 4 },
                  1024: { slidesPerView: 5 },
              }}
              loop={true}
              spaceBetween={30}
              className="w-full"
            >
              {
                brands.map((brand) => (
                  <SwiperSlide key={brand.id}>
                    <Image src={brand.img} alt="" className="w-37.5" width={2000} height={2000} />
                  </SwiperSlide>
                ))
              }
            </Swiper>
          </div>
      </div>
      <Newsletter />
    </main>
  );
}
