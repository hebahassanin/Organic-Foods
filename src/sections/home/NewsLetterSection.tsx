
import img1 from "../../assets/images/newsLetter-banner.png";
export default function NewsLetterSection() {
  return (
    <>
    <section className="relative overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat
     min-h-100 py-10" style={{backgroundImage:`url(${img1})`}}>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10
         items-center h-full min-h-100">

            {/* Left Side */}
            <div className="text-white max-w-lg pl-15">
               <span className="inline-block mb-3 text-green-300 font-semibold uppercase tracking-wider">
                 Stay Connected
               </span>

                <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                    Get 25% Discount
                    <br />
                    On Your First Purchase
                </h3>
                <p className="mt-4 text-base md:text-lg text-gray-100 leading-relaxed">
                    Subscribe to our newsletter and get exclusive offers,
                    fresh deals, and healthy food updates delivered to your inbox.
                </p>
            </div>
            
            {/* Right Side */}
            <form className="flex flex-col gap-4 max-w-md w-full pl-5">

                 <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full px-5 py-4 bg-white rounded-xl border border-gray-200
                    outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-4 rounded-xl
                    font-semibold text-lg hover:bg-green-700 transition-colors
                    duration-300 cursor-pointer">
                     Subscribe Now
                </button>
                <p className="text-sm text-white/80 text-center">
                    We respect your privacy. No spam, ever.
                </p>

            </form>

        </div>

    </section>

    </>
  )
}
