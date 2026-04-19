import Image from 'next/image';
import {  ChevronRight, MapPin, Mail, Smartphone } from 'lucide-react';
import Link from 'next/link';
import { Raleway } from "next/font/google";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
});

function Footer() {

  return (
    <footer>
        <div className="bg-black px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-8 pb-8">
            <div className="flex flex-col gap-2 items-center border-b border-[#d0d0d033]">
                <Image src="/logo_header.png" alt="" className='w-4xs' width={150} height={150} />
                <p className='text-gray-500 text-center'>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece <br /> of classical Latin literature from 45 BC, making it over 2000 years old.</p>
                {/* <div className="flex items-center gap-2 pb-4"><p className={`uppercase text-white pr-4 ${raleway.className}`}>follow us</p> <span className='bg-white rounded-full p-1.5 hover:bg-[#3b5998] hover:text-white duration-300 cursor-pointer'><Facebook size={20}/></span> <span className='bg-white rounded-full p-1.5 hover:bg-[#00b6f1] hover:text-white duration-300 cursor-pointer'><Twitter /></span> <span className='bg-white rounded-full p-1.5 hover:bg-[#da2e75] hover:text-white duration-300 cursor-pointer'> <Instagram /></span></div> */}
            </div>
            <div className="grid xl:grid-cols-4 2xl:grid-cols-5 lg:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 gap-2 pt-8">
                <div className="">
                    <h3 className='uppercase text-white'>Our Shops</h3>
                    <ul className="flex flex-col gap-2 mt-4">
                        <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Product Support</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />PC Setup & Support</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Services</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Extended Service Plans</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Community</Link>
                        </li>
                    </ul>
                </div>
                <div className="">
                    <h3 className='uppercase text-white'>My Account</h3>
                    <ul className="flex flex-col gap-2 mt-4">
                        <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />My Account</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Checkout</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Order History</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Your Transactions</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Account Downloads</Link>
                        </li>
                    </ul>
                </div>
                <div className="">
                    <h3 className='uppercase text-white'>Information</h3>
                    <ul className="flex flex-col gap-2 mt-4">
                        <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />About US</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Contact us</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Warranty And Services</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Support 24/7 Page</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Terms And Conditions</Link>
                        </li>
                    </ul>
                </div>
                <div className="">
                    <h3 className='uppercase text-white'>Extras</h3>
                    <ul className="flex flex-col gap-2 mt-4">
                        <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Brands</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Gift Certificates</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Affiliates</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Specials</Link>
                        </li>
                         <li className='hover:ml-1.5 hover:text-[#0f8db3] text-gray-400 duration-300'>
                            <Link href="/" className='flex items-center text-[14px]'><ChevronRight size={16} />Returns</Link>
                        </li>
                    </ul>
                </div>
                <div className="w-61">
                    <h3 className='uppercase text-white'>Contact Us</h3>
                    <div className="flex flex-col gap-2 mt-4">
                        <div className="flex gap-1 items-center">
                            <span className='text-white bg-gray-600 p-2 rounded-sm h-fit'><MapPin size={18} /></span>
                            <p className='text-gray-400 text-[14px]'>Address : No 40 Baria Sreet 133/2 NewYork City,NY, United States</p>
                        </div>
                        <div className="flex gap-1 items-center">
                            <span className='text-white bg-gray-600 p-2 rounded-sm h-fit'><Mail size={18} /></span>
                            <p className='text-gray-400 text-[14px]'>Email : contact@revs.com</p>
                        </div>
                        <div className="flex gap-1 items-center">
                            <span className='text-white bg-gray-600 p-2 rounded-sm h-fit'><Smartphone size={18} /></span>
                            <p className='text-gray-400 text-[14px]'>Phone : 0146333754</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="bg-[#0f8db3] pt-4 pb-4 flex flex-col items-center gap-1.5">
            <p className="text-white text-center">SO Top Market © 2026. All Rights Reserved. Designed by OpenCartWorks.Com</p>
            <Image src="/payment.png" alt="" className='xs:w-5/6 md:w-50 lg:w-100 xl:w-75' width={2000} height={2000} />
        </div>
    </footer>
  )
}

export default Footer;