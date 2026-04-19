import PageLink from "../components/page link/pageLink";


function FAQS() {
    const css = "w-full justify-between flex flex-col gap-6 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-2 pb-2";

  return (
    <main>
        <div className={`${css} pt-10 pb-10`}>
            <PageLink title="FAQS" />
        </div>
    </main>
  )
}

export default FAQS