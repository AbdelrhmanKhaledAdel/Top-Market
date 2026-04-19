import Link from "next/link";
// import Image from "next/image";
import { Routes } from "@/app/constants/enums";


function MenuPage() {
  const links = [
    {
      id: crypto.randomUUID(),
      title: "About Us",
      href: Routes.ABOUT
    },
    {
      id: crypto.randomUUID(),
      title: "Services",
      href: Routes.SERVICES
    },
     {
      id: crypto.randomUUID(),
      title: "Faqs",
      href: Routes.FAQS
    },
     {
      id: crypto.randomUUID(),
      title: "Contact Us",
      href: Routes.CONTACT
    },
     {
      id: crypto.randomUUID(),
      title: "Support 24/7 Page",
      href: Routes.SUPPORT
    },
     {
      id: crypto.randomUUID(),
      title: "Typography",
      href: Routes.TYPOGRAPHY
    },
     {
      id: crypto.randomUUID(),
      title: "Photo Gallery",
      href: Routes.Gallery
    },
     {
      id: crypto.randomUUID(),
      title: "SiteMap",
      href: Routes.SITEMAP
    },
     {
      id: crypto.randomUUID(),
      title: "Page 404",
      href: Routes.ERROR
    },
     {
      id: crypto.randomUUID(),
      title: "Coming Soon",
      href: Routes.COMING
    },
  ];
  return (

    <div className="absolute left-0 top-full mt-2 w-80 bg-gray-100 text-gray-600 text-[12px] shadow-xl rounded-md p-6 gap-4 grid grid-cols-2 border-t-[#0f8db3] border-t-4 z-2">
      {
        links.map( (link) => (
          <Link key={link.id} href={link.href} className="hover:text-[#0f8db3]">{link.title}</Link>
        ))
      }
    </div>

  )
}

export default MenuPage;