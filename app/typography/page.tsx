import PageLink from "../components/page link/pageLink";


function TypoGraphy() {
    const css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

  return (
    <main>
        <div className={`${css} pt-10 pb-10`}>
            <PageLink title="Typography" />
        </div>
        <div className={`${css} pt-10 pb-10`}>
            <div className="border-b border-b-[#eee] pt-3 pb-3">
                <h1 className="text-[30px] text-[#7d7d7d] font-medium">Core Typography</h1>
            </div>
            <div className="flex gap-4">
                <div className="pb-5">
                    <h2 className="text-[#495057] text-[23px] mb-5 font-medium">Headings</h2>
                    <p className="mb-5 text-[#7d7d7d]">All HTML headings, <code className="text-[#c7254e] bg-[#f9f2f4] p-0.5 rounded-sm">{"<h1>"}</code> through <code className="text-[#c7254e] bg-[#f9f2f4] p-0.5 rounded-sm">{"<h6>"}</code>, are available.</p>
                    <div className="p-[15px] border-3 border-[#f7f7f9] flex flex-col gap-[15px]">
                        <p className="text-[36px] text-[#7d7d7d]">h1. Bootstrap heading</p>
                        <p className="text-[30px] text-[#7d7d7d]">h1. Bootstrap heading</p>
                        <p className="text-[24px] text-[#7d7d7d]">h1. Bootstrap heading</p>
                        <p className="text-[18px] text-[#7d7d7d]">h1. Bootstrap heading</p>
                        <p className="text-[14px] text-[#7d7d7d]">h1. Bootstrap heading</p>
                        <p className="text-[12px] text-[#7d7d7d]">h1. Bootstrap heading</p>
                    </div>
                </div>
            </div>
           
        </div>
    </main>
  )
}

export default TypoGraphy;