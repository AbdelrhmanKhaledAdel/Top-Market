import { X, Plus, Minus } from 'lucide-react';
import Link from 'next/link';
import { Dispatch, SetStateAction, useState } from 'react';



const MenuMobile = ({setOpenMobile}: {setOpenMobile: Dispatch<SetStateAction<boolean>>}) => {
    const [open,setOpen] = useState(false);

    return (
        <div className="absolute left-0 top-0 mt-2 w-65 h-full bg-white shadow-xl p-6 gap-4 z-2">
            <button className='cursor-pointer absolute top-5 right-5 bg-[#0f8db3] text-white' onClick={() => setOpenMobile(false)}><X /></button>
            <ul className='flex flex-col gap-2 pt-22 '>
                <li className='flex justify-between items-center border-b-2 border-b-gray-300 pb-1.5'>
                    <Link href="/" className='flex justify-between hover:text-[#0f8db3] duration-300 font-normal uppercase'>home</Link>
                </li>
                <li className='flex justify-between items-center border-b-2 border-b-gray-300 pb-1.5'>
                    <Link href="/" className='flex justify-between hover:text-[#0f8db3] duration-300 font-normal uppercase'>electronic</Link>
                    <span>
                        <Plus size={20} className='bg-gray-800 text-white cursor-pointer'/>
                        {/* <Minus size={20} className='bg-gray-800 text-white cursor-pointer'/> */}
                    </span>
                </li>
                <li className='flex justify-between items-center border-b-2 border-b-gray-300 pb-1.5'>
                    <Link href="/" className='flex justify-between hover:text-[#0f8db3] duration-300 font-normal uppercase'>electronic</Link>
                    <span>
                        <Plus size={20} className='bg-gray-800 text-white cursor-pointer'/>
                        {/* <Minus size={20} className='bg-gray-800 text-white cursor-pointer'/> */}
                    </span>
                </li>
            </ul>
        </div>
    )
};

export default MenuMobile;
