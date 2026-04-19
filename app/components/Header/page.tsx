"use client";
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { User, Search, CircleChevronDown, Heart, ShoppingBag, GitCompare, Menu } from 'lucide-react';
import MenuPage from './components/MenuPage';
import MenuElectronic from './components/MenuElectronic';
import MenuBlog from './components/MenuBlog';
import MenuMobile from './components/MenuMobile';
import MenuCart from './components/MenuCart';



export default function Header() {
  // eslint-disable-next-line prefer-const
  let css = "w-full items-center justify-between flex px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";
  const [openPage, setOpenPage] = useState(false);
  const [openElectronic, setOpenElectronic] = useState(false);
  const [openBlog, setOpenBlog] = useState(false);
  const [openMobile, setOpenMobile] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  
  return (
    <div>
        <div className={`${css} bg-gray-50`}>
          <p className='text-[#2d2d2d]'>Default welcome msg!</p>
          <div>
            <div className='text-[#2d2d2d] flex items-center gap-2' >
              <User /> <Link href="/login"className='hover:text-[#0f8db3] duration-300'>Login</Link> / <Link href="/register"className='hover:text-[#0f8db3] duration-300'>Register</Link>
            </div>
          </div>
        </div>
        <div className={`bg-[#0f8db3] ${css} md:justify-center sm:justify-center xs:justify-center lg:justify-between xl:justify-between  md:flex-col sm:flex-col lg:flex-row xl:flex-row gap-2.5`}>
          <div>
            <Link href="/"><Image src="/logo_header.png" alt="home" className='w-4xs' width={150} height={150} /></Link>
          </div>
          <div className="items-center lg:flex xl:flex md:flex sm:hidden xs:hidden">
            <input type="text" placeholder='Search...' className='p-2 bg-white w-2xs outline-none rounded-l-sm' />
            <div className='p-2 bg-[#0c6d8a] text-white rounded-r-sm'>
              <Search />
            </div>
          </div>
          <div className="lg:flex xl:flex flex-col md:hidden sm:hidden  xs:hidden">
            <h4 className='font-bold text-white'>Call Us Now: <span className='font-thin'>0146333754</span></h4>
            <p className='text-white'>Email:contact@revs.com</p>
          </div>
        </div>
        <div className={`bg-[#0c6d8a] ${css}`}>
          <ul className="lg:flex xl:flex md:hidden sm:hidden  xs:hidden">
  
            <li className='text-white font-medium uppercase hover:underline duration-300 pr-4 text-[14px] flex items-center'><Link href="/">Home</Link></li>
            <li className='text-white font-medium uppercase hover:underline duration-300 px-4 text-[14px] flex items-center'><Link href="/features">features</Link></li>
            <li className='text-white font-medium uppercase hover:underline duration-300 px-4 text-[14px] flex items-center relative' onClick={() => openElectronic ? setOpenElectronic(false) : setOpenElectronic(true)}>
              <Link href="/" className='flex'>electronic <CircleChevronDown  className='w-4 ml-1'/> </Link>
              {openElectronic && <MenuElectronic />}
            </li>
            <li className='text-white font-medium uppercase hover:underline duration-300 px-4 text-[14px] flex items-center relative' onClick={() => openBlog ? setOpenBlog(false) : setOpenBlog(true)}> 
              <Link href="/" className='flex'>blog <CircleChevronDown className='w-4 ml-1'/> </Link>
              {openBlog && <MenuBlog />}
            </li>
            <li className='text-white font-medium uppercase hover:underline duration-300 px-4 text-[14px] flex items-center relative' onClick={() => openPage ? setOpenPage(false) : setOpenPage(true)}>
              <Link href="" className='flex'>pages <CircleChevronDown className='w-4 ml-1' /> </Link>
              {openPage && <MenuPage />}
            </li>
            <li className='text-white font-medium uppercase hover:underline duration-300 px-4 text-[14px] flex items-center'><Link href="/">MarketPlace</Link></li>
          </ul>
          <div>
            <button className='bg-[#0f5f78] text-white p-2 rounded-md cursor-pointer sm:flex lg:hidden xl:hidden md:flex ' onClick={() => openMobile ? setOpenMobile(false) : setOpenMobile(true)}>
              <Menu />
            </button>
            {openMobile && <MenuMobile setOpenMobile={setOpenMobile} />}
          </div>
          <div className="flex gap-3">
            <div className='bg-white p-1 rounded-full text-[#0f8db3] cursor-pointer'><Heart /></div>
            <div className='bg-white p-1 rounded-full text-[#0f8db3] cursor-pointer'><GitCompare /></div>
            <div className="relative">
              <div className='bg-white p-1 rounded-full text-[#0f8db3] cursor-pointer' onClick={() => openCart ? setOpenCart(false) : setOpenCart(true)}>
                <ShoppingBag />
                <div className='absolute -top-2 -right-2 bg-white rounded-full w-5.5 h-5.5 flex items-center justify-center text-[#0f8db3]'>0</div>
              </div>
              {openCart && <MenuCart />}
            </div>
          </div>
        </div>
    </div>
  )
}