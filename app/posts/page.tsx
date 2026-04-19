// import Image from "next/image";
import PageLink from "../components/page link/pageLink";
import Sidebar from "../components/Sidebar/Sidebar";

// const posts = Array.from({ length: 10 }).map((_, i) => ({
//   id: i + 1,
//   title: "Lorem ipsum dolor sit amet",
//   date: "10 Nov",
//   img: "/https://picsum.photos/300/200?random=" + (i + 1),
// }));



function page() {
    const css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

  return (
    <main>
        <div className={`${css} pt-10 pb-10`}>
            <PageLink title="Photo Gallery" />
        </div>
        <div className={`${css} pb-10`}>
            <Sidebar />
        </div>
    </main>
  )
}

export default page