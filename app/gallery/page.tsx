"use client";
import { useState } from "react";
import PageLink from "../components/page link/pageLink"
import Image from "next/image";


const Gallery = () => {
    const css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";
    const [tabs, setTabs] = useState(4)

    return(
        <main>
            <div className={`${css} pt-10 pb-10`}>
                <PageLink title="Photo Gallery" />
            </div>
            <div className={`${css} pt-10 pb-10`}>
                <ul className="flex items-center gap-1 relative">
                    <li className={`pt-2 pb-2 pr-5 pl-5 ${tabs === 4 ? "bg-[#0f8db3] text-white" : "bg-gray-200"} uppercase cursor-pointer`} onClick={() => setTabs(4)}>tabs demo 1 (4 columns)</li>
                    <li className={`pt-2 pb-2 pr-5 pl-5 ${tabs === 3 ? "bg-[#0f8db3] text-white" : "bg-gray-200"}  uppercase cursor-pointer`} onClick={() => setTabs(3)}>tabs demo 2 (3 columns)</li>
                    <li className={`pt-2 pb-2 pr-5 pl-5 ${tabs === 2 ? "bg-[#0f8db3] text-white" : "bg-gray-200"}  uppercase cursor-pointer`} onClick={() => setTabs(2)}>tabs demo 3 (2 columns)</li>
                    <span className={`w-3 h-3 bg-[#0f8db3] absolute top-[32px] left-[110px] rotate-[45deg]`}></span>
                </ul>
                <div className={`mt-6 grid grid-cols-${tabs} gap-3`}>
                    <Image src="/1.jpg" alt="" width={2000} height={2000} />
                    <Image src="/2.jpg" alt="" width={2000} height={2000} />
                    <Image src="/3.jpg" alt="" width={2000} height={2000} />
                    <Image src="/4.jpg" alt="" width={2000} height={2000} />
                    <Image src="/6.jpg" alt="" width={2000} height={2000} />
                    <Image src="/8.jpg" alt="" width={2000} height={2000} />
                    <Image src="/9.jpg" alt="" width={2000} height={2000} />
                    <Image src="/10.jpg" alt="" width={2000} height={2000} />
                    <Image src="/11.jpg" alt="" width={2000} height={2000} />
                    <Image src="/3.jpg" alt="" width={2000} height={2000} />
                    <Image src="/4.jpg" alt="" width={2000} height={2000} />
                </div>
            </div>
        </main>
    )
};
// 370px 3 610px 2
export default Gallery;