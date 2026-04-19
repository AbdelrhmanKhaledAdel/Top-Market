

function Newsletter() {
  return (
    <div className="bg-[url('/bg-newsltter5.jpg')] bg-cover bg-no-repeat bg-center px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 pt-10 pb-10 flex flex-col items-center">
        <h1 className="text-white font-bold mb-4">SIGN UP FOR NEWSLETTER</h1>
        <div className="flex items-center">
            <input type="text" placeholder="Your email address..." className="outline-none rounded-tl-2xl rounded-bl-2xl p-2.5 bg-white border-none w-lg" />
            <button className="border-none bg-[#0f8db3] text-white uppercase font-extrabold rounded-tr-2xl p-3 rounded-br-2xl text-[14px] cursor-pointer hover:bg-[#0c6d8a] duration-300">Subscribe</button>
        </div>
    </div>
  )
}

export default Newsletter;