import Image from "next/image";


const MenuBlog = () => {
    return (
        <div className="absolute left-0 top-full mt-2 w-dvh bg-white shadow-xl rounded-md p-6 gap-4 grid border-t-[#0f8db3] border-t-4 z-2 flex-col">
            <div className="grid grid-cols-6 gap-2">
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/blog-col1.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">blog 1 column</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/blog-col2.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">blog 2 column</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/blog-col3.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">blog 3 column</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/blog-col4.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">blog 4 column</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/blog-list.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">blog list</h5>
                </div>
            </div>
            <div className="grid grid-cols-6 gap-2">
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/article-default.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">default</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/article-style1.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">page default 1</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/article-style2.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">page default 2</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/article-style3.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">page default 3</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/article-style4.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">page default 4</h5>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                    <Image src="/article-style5.png" alt="" className="w-20" width={2000} height={2000} />
                    <h5 className="text-gray-500 uppercase hover:text-[#0f8db3] duration-300 cursor-pointer">page default 5</h5>
                </div>
            </div>
        </div>
    )
};

export default MenuBlog;