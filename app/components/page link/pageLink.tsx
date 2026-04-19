import { ChevronRight, Home } from "lucide-react"
import Link from "next/link"

function PageLink({title}: {title: string}) {
  return (
    <p className="text-gray-500 flex items-center font-semibold text-[14px]">
        <Link href="/"><Home size={16} className="hover:text-[#0f8db3] duration-300 mr-1.5" /></Link>
        <ChevronRight />
        <span className="ml-1.5 uppercase">{title}</span>
    </p>
  )
}

export default PageLink;