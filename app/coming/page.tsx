import Image from "next/image";
import PageLink from "../components/page link/pageLink";
import { Raleway } from "next/font/google";
import Link from "next/link";
import Newsletter from "../components/newsletter/Newsletter";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
});

function ComingSoon() {
    const css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

  return (
    <main>
        <div className={`${css} `}>
            <PageLink title="Coming Soon" />
            <div className="mt-3">
                <Image src="/comingsoon.jpg" alt="" width={2000} height={2000} />
            </div>
            <div className="mt-2 mb-5">
                <h2 className={`mb-1.5 text-[20px] ${raleway.className} text-gray-700`}>Config page maintenance</h2>
                <ul className="flex flex-col gap-3">
                    <li className="flex items-center gap-2">
                        <span className="w-7 h-7 bg-gray-800 rounded-full text-white flex items-center justify-center">1</span>
                        <p>Open your site in <Link href="/" className="text-[#0f8db3] underline">maintenance mode</Link></p>
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="w-7 h-7 bg-gray-800 rounded-full text-white flex items-center justify-center">2</span>
                        <p>Open your OpenCart admin panel and navigate to the Opencartwork &gt; So Theme Config.</p>
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="w-7 h-7 bg-gray-800 rounded-full text-white flex items-center justify-center">3</span>
                        <p>So Theme Config to Click Tab Pages &gt; Comingsoon on the right of your store name to open settings page</p>
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="w-7 h-7 bg-gray-800 rounded-full text-white flex items-center justify-center">4</span>
                        <p>Click Save button on the top right of the page to save the changes:</p>
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="w-7 h-7 bg-gray-800 rounded-full text-white flex items-center justify-center">5</span>
                        <p>Log off and refresh the page to see maintenance mode enabled on your site.</p>
                    </li>
                </ul>
            </div>
        </div>
        <Newsletter />
    </main>
  )
}

export default ComingSoon