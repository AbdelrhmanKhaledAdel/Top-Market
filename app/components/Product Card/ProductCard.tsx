import Image from "next/image";
import { Heart, GitCompare, Search } from "lucide-react";
import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ProductCard = ({product}:{product: any})=> {
  return (
    <div className="border border-[#ebebeb] p-4 bg-white">
      <div className="relative">
        <Link href="">
            <Image
                src={product.image}
                alt={product.title}
                width={300}
                height={300}
                className="w-full"
            />
        </Link>
        <span className="absolute hidden bg-[#0f8db3] rounded-full top-5/12 right-5/12 text-white cursor-pointer p-1.5"><Search /></span>
      </div>
      <div className="text-center">
        <h3 className="mt-2 font-semibold">{product.title}</h3>
        <p className="text-[#0f8db3] font-bold">${product.price}.00 </p>
        <div className="gap-1 mt-2.5 justify-between hidden">
            <button className="bg-[#0f8db3] rounded-full text-white pl-2.5 pr-2.5">Add To Cart</button>
            <div className="flex gap-1">
                <span className="p-0.5 text-[#0f8db3] rounded-full border-2 border-[#0f8db3] hover:bg-[#0f8db3] cursor-pointer hover:text-white duration-300"><Heart /></span>
                <span className="p-0.5 text-[#0f8db3] rounded-full border-2 border-[#0f8db3] hover:bg-[#0f8db3] cursor-pointer hover:text-white duration-300"><GitCompare /></span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard