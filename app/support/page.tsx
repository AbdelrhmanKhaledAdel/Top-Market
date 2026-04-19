import { CalendarPlus, ArrowRight, FolderOpen, Box, CircleQuestionMark } from "lucide-react";
import PageLink from "../components/page link/pageLink";


const Support = () => {
    const css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

    return(
        <main>
            <div className={`${css} pt-10 pb-10`}>
                <PageLink title="Support 24/7 Page" />
            </div>
            <div className={`${css} pt-10 pb-10 text-center`}>
                <div className="relative">
                    <h1 className="text-[30px] text-gray-600 font-medium">HAVE A QUESTION?</h1>
                    <span className="h-1 left-[47%] w-17 absolute bg-[#0f8db3] "></span>
                </div>
                <p className="text-gray-500 text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi cum voluptates minus architecto excepturi pariatur nemo placeat illo doloremque enim, doloribus tenetur laboriosam vel ipsum quasi repudiandae animi eos ducimus?</p>
                <div className="grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 gap-4">
                    <div className="bg-[#0f8db3] w-full flex items-center justify-between p-5">
                        <div className="text-white pr-5"><CalendarPlus size={60} /></div>
                        <div className="flex flex-col gap-3 text-start items-start mb-5 text-white">
                            <h2>KNOWLEDGE BASE</h2>
                            <p className="text-[15px]">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi fuga veniam earum amet. Quam tempora saepe rerum similique? Porro, sequi.</p>
                        </div>
                        <div className="text-white"><ArrowRight size={40} /></div>
                    </div>
                    <div className="bg-[#0f8db3] w-full flex items-center justify-between p-5">
                        <div className="text-white pr-5"><Box size={60} /></div>
                        <div className="flex flex-col gap-3 text-start items-start mb-5 text-white">
                            <h2>KNOWLEDGE BASE</h2>
                            <p className="text-[15px]">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi fuga veniam earum amet. Quam tempora saepe rerum similique? Porro, sequi.</p>
                        </div>
                        <div className="text-white"><ArrowRight size={40} /></div>
                    </div>
                    <div className="bg-[#0f8db3] w-full flex items-center justify-between p-5">
                        <div className="text-white pr-5"><FolderOpen size={60} /></div>
                        <div className="flex flex-col gap-3 text-start items-start mb-5 text-white">
                            <h2>KNOWLEDGE BASE</h2>
                            <p className="text-[15px]">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi fuga veniam earum amet. Quam tempora saepe rerum similique? Porro, sequi.</p>
                        </div>
                        <div className="text-white"><ArrowRight size={40} /></div>
                    </div>
                    <div className="bg-[#0f8db3] w-full flex items-center justify-between p-5">
                        <div className="text-white pr-5"><CircleQuestionMark size={60} /></div>
                        <div className="flex flex-col gap-3 text-start items-start mb-5 text-white">
                            <h2>KNOWLEDGE BASE</h2>
                            <p className="text-[15px]">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi fuga veniam earum amet. Quam tempora saepe rerum similique? Porro, sequi.</p>
                        </div>
                        <div className="text-white"><ArrowRight size={40} /></div>
                    </div>
                </div>
            </div>
        </main>
    )
};

export default Support