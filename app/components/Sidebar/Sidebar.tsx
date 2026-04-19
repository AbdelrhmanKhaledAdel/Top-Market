import { Search, Diamond } from "lucide-react";
import Image from "next/image";


const sellers = [
    {
        id: crypto.randomUUID(),
        img: "/52-200x200.jpg",
        title: "Cornedbeef Turkeyse",
        price: 100
    },
    {
        id: crypto.randomUUID(),
        img: "/52-200x200.jpg",
        title: "Cornedbeef Turkeyse",
        price: 100
    },
    {
        id: crypto.randomUUID(),
        img: "/52-200x200.jpg",
        title: "Cornedbeef Turkeyse",
        price: 100
    },
    {
        id: crypto.randomUUID(),
        img: "/52-200x200.jpg",
        title: "Cornedbeef Turkeyse",
        price: 100
    },
    {
        id: crypto.randomUUID(),
        img: "/52-200x200.jpg",
        title: "Cornedbeef Turkeyse",
        price: 100
    },
]

const Sidebar = () => (
    <aside className="w-full md:w-1/4 space-y-6">
      {/* Search */}
      <div className="mb-4 flex">
        <input
          placeholder="Search Article:"
          className="w-full border-gray-200 border p-2 rounded-tl rounded-bl outline-none"
        />
        <span className="pt-1 pb-1 pl-3 pr-3 bg-gray-700 text-white items-center flex rounded-tr rounded-br"><Search /></span>
      </div>

      {/* Categories */}
      <div className="shadow border-gray-300 border">
        <h3 className="font-semibold pt-2 pb-2 pl-4 pr-4 bg-gray-200">CATEGORIES</h3>
        <ul className="space-y-2 text-gray-600">
          {[1, 2, 3, 4, 5].map((c) => (
            <li key={c} className="border-b border-b-gray-200 pt-1 pb-1 pl-3 pr-3 m-0">Demo Category {c}</li>
          ))}
        </ul>
      </div>

      {/* Best Sellers */}
      <div className="shadow border-gray-300 border">
        <h3 className="font-semibold flex gap-1 items-center pt-2 pb-2 pl-4 pr-4 bg-gray-200"><Diamond /> BEST SELLERS</h3>
        <div className="space-y-3">
          {sellers.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              {/* <div className=" bg-gray-200 rounded" /> */}
              <Image src={item.img} alt="" className="w-12 h-12" width={2000} height={2000} />
              <div>
                <p className="text-sm">{item.title}</p>
                <span className="text-[#0f8db3] text-sm font-semibold">${item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
)

export default Sidebar