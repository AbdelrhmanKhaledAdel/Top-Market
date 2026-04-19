import Image from 'next/image'
import Link from 'next/link'

function MenuElectronic() {
  return (
    <div className="absolute left-0 top-full mt-2 w-dvh bg-white shadow-xl rounded-md p-6 gap-4 grid grid-cols-3 border-t-[#0f8db3] border-t-4 z-2">
        <div>
            <Image src="/menu-img1.jpg" alt='' width={2000} height={2000} />
            <h4 className='text-[20px] text-black pt-3 pb-3 uppercase border-b border-gray-200'>Fashion1</h4>
            <ul className="pt-3 flex flex-col gap-1.5 text-gray-600">
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Speakers</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Rengae manges</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Angene mafin</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Fashion</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Egante mangetes</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Macs</Link></li>
            </ul>
        </div>
        <div>
            <Image src="/menu-img2.jpg" alt='' width={2000} height={2000} />
            <h4 className='text-[20px] text-black pt-3 pb-3 uppercase border-b border-gray-200'>Electronics</h4>
            <ul className="pt-3 flex flex-col gap-1.5 text-gray-600">
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Pearl Jewelry</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Denta magela</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Delicacies</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Jewelry</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Delicacies</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Sushi Cormer</Link></li>
            </ul>
        </div>
        <div>
            <Image src="/menu-img3.jpg" alt='' width={2000} height={2000} />
            <h4 className='text-[20px] text-black pt-3 pb-3 uppercase border-b border-gray-200'>Sports</h4>
            <ul className="pt-3 flex flex-col gap-1.5 text-gray-600">
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Speakers</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Electronics</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Angene mafin</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Necklaces</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Alarms</Link></li>
                <li className='hover:text-[#0f8db3] duration-300 cursor-pointer'><Link href="">Qunge genga</Link></li>
            </ul>
        </div>
    </div>
  )
}

export default MenuElectronic