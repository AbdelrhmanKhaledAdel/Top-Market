/* eslint-disable prefer-const */
import Image from "next/image";
import { Raleway } from "next/font/google";
import Newsletter from "../components/newsletter/Newsletter";
import PageLink from "../components/page link/pageLink";

 const raleway = Raleway({
    subsets: ["latin"],
    weight: ["400", "700"],
  });

const page = () => {
    let css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

    return(
        <main>
            <div className={`pt-10 pb-10 ${css}`} >
                <PageLink title="ABOUT US" />
                <div className="w-full">
                    <Image src="/image-about-1.jpg" className="w-full" alt="" width={2000} height={2000} />
                    <h1 className={`${raleway.className} text-center font-black mt-4 mb-2 text-[20px] uppercase`}>welcome to Top Market</h1>
                    <p className="text-gray-500 text-center text-[14px]">
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim.
                    </p>
                </div>
            </div>
            <div className={`pt-10 pb-10 ${css} bg-[#f8f8f8]`}>
                <h1 className={`${raleway.className} text-center font-black mt-4 mb-2 text-[18px] uppercase`}>Meet our team</h1>
                <p className="text-gray-500 text-center text-[14px]">
                    We are working hard with passion day by day to deliver best kitchen items to you. Besides work, we love backpacking, <br /> baking for fun, and sky-diving, etc.
                </p>
                <div className="grid grid-cols-4 gap-6">
                    <div className="flex flex-col">
                        <Image src="/ourmember01.jpg" className="rounded-full" alt="" width={2000} height={2000} />
                        <h3 className="text-center font-semibold mt-1.5 mb-1.5 uppercase">KATHARIN</h3>
                        <span className="text-gray-500 text-center">Administrator, Web Designer</span>
                    </div>
                    <div className="flex flex-col">
                        <Image src="/ourmember02.jpg" className="rounded-full" alt="" width={2000} height={2000} />
                        <h3 className="text-center font-semibold mt-1.5 mb-1.5 uppercase">KATHARIN</h3>
                        <span className="text-gray-500 text-center">Administrator, Web Designer</span>
                    </div>
                    <div className="flex flex-col">
                        <Image src="/ourmember03.jpg" className="rounded-full" alt="" width={2000} height={2000} />
                        <h3 className="text-center font-semibold mt-1.5 mb-1.5 uppercase">KATHARIN</h3>
                        <span className="text-gray-500 text-center">Administrator, Web Designer</span>
                    </div>
                    <div className="flex flex-col">
                        <Image src="/ourmember04.jpg" className="rounded-full" alt="" width={2000} height={2000} />
                        <h3 className="text-center font-semibold mt-1.5 mb-1.5 uppercase">KATHARIN</h3>
                        <span className="text-gray-500 text-center">Administrator, Web Designer</span>
                    </div>
                </div>
            </div>
            <div className={`pt-10 pb-10 ${css}`}>
                <div className="grid grid-cols-3 gap-6">
                    <div className="flex flex-col gap-2.5 items-center">
                        <Image src="/image01.jpg" className="w-full" alt="" width={2000} height={2000} />
                        <h1 className={`${raleway.className} text-[20px] font-extrabold uppercase`}>What we really do?</h1>
                        <p className="text-center text-gray-400 text-[14px]">Get all the best deals, sales and offers from the best online shopping store in UAE. Sign up now !</p>
                    </div>
                    <div className="flex flex-col gap-2.5 items-center">
                        <Image src="/image02.jpg" className="w-full" alt="" width={2000} height={2000} />
                        <h1 className={`${raleway.className} text-[20px] font-extrabold uppercase`}>Our Version</h1>
                        <p className="text-center text-gray-400 text-[14px]">Get all the best deals, sales and offers from the best online shopping store in UAE. Sign up now !</p>
                    </div>
                    <div className="flex flex-col gap-2.5 items-center">
                        <Image src="/image03.jpg" className="w-full" alt="" width={2000} height={2000} />
                        <h1 className={`${raleway.className} text-[20px] font-extrabold uppercase`}>History of Beginning</h1>
                        <p className="text-center text-gray-400 text-[14px]">Get all the best deals, sales and offers from the best online shopping store in UAE. Sign up now !</p>
                    </div>
                </div>
            </div>
            <Newsletter />
        </main>
    )
};

export default page;