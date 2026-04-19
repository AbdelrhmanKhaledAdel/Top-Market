import Newsletter from "../components/newsletter/Newsletter";
import PageLink from "../components/page link/pageLink";
import { Raleway } from "next/font/google";

 const raleway = Raleway({
    subsets: ["latin"],
    weight: ["400", "700"],
  });

function page() {
    const css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

  return (
    <main>
        <div className={`${css} `}>
            <PageLink title="Services" />
            <div className="flex flex-col pb-5 border-b border-b-gray-300">
              <h1 className={`flex items-center gap-5 ${raleway.className} mb-5 text-2xl`}>
                <span className="bg-gray-700 w-10 h-10 flex justify-center items-center rounded-full text-white">1</span>
                <p className="text-gray-700">What products are warranted?</p>
              </h1>
              <p className="text-gray-500 mb-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              <ul className="flex flex-col gap-2 list-disc text-gray-500 pl-5">
                <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                <li>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                <li>Ut enim ad minim veniam, quis nostrud exercitation</li>
                <li>Ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
              </ul>
            </div>
            <div className="flex flex-col pt-5 pb-5 border-b border-b-gray-300">
              <h1 className={`flex items-center gap-5 ${raleway.className} mb-5 text-2xl`}>
                <span className="bg-gray-700 w-10 h-10 flex justify-center items-center rounded-full text-white">2</span>
                <p className="text-gray-700">Where to go for warranty service?</p>
              </h1>
              <p className="text-gray-500 mb-5">Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>
            <div className="flex flex-col pt-5 pb-5 border-b border-b-gray-300">
              <h1 className={`flex items-center gap-5 ${raleway.className} mb-5 text-2xl`}>
                <span className="bg-gray-700 w-10 h-10 flex justify-center items-center rounded-full text-white">3</span>
                <p className="text-gray-700">I can exchange or return an item?</p>
              </h1>
              <p className="text-gray-700 mb-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum</p>
              <blockquote className="pt-2.5 pb-2.5 pr-5 pl-5 text-[17px] border-l-5 border-l-[#eee] text-gray-700">
                <p>Lorem ipsum dolor sit amet conse ctetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <small>Quote&apos;s author in Source Title</small>
              </blockquote>
              <p className="text-gray-700 mt-5">Adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
            </div>
            <div className="flex flex-col pt-5 pb-10">
              <h1 className={`flex items-center gap-5 ${raleway.className} mb-5 text-2xl`}>
                <span className="bg-gray-700 w-10 h-10 flex justify-center items-center rounded-full text-white">4</span>
                <p className="text-gray-700">In some cases, the warranty is not provided?</p>
              </h1>
              <p className="text-gray-700 mb-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              <ul className="flex flex-col gap-2 list-disc text-gray-500 pl-5">
                <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                <li>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</li>
                <li>Ut enim ad minim veniam, quis nostrud exercitation</li>
                <li>Ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
              </ul>
            </div>
        </div>
        <Newsletter />
    </main>
  )
}

export default page;