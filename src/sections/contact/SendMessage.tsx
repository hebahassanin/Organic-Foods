
import farmImg from "../../assets/images/contactSectionImg/ourFarm.jpeg";

export default function SendMessage() {

   
  return (
    <>
    <section className="container mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-10 mt-2 mb-8">

       <div className="order-2 lg:order-1">
            <img src={farmImg} alt="Our Farm" className="w-full h-full object-cover rounded-xl 
            border-2 border-gray-200"/>
        </div>
        <div className="order-1 lg:order-2 ">
            <h2 className="font-bold text-3xl mb-5 text-green-600 uppercase">
                send us a message
            </h2>
            <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Your Name" 
                    className="w-full border-2 border-gray-200 px-4 py-2 rounded-lg
                    outline-none focus:border-green-600 transition-colors"/>
                    <input type="email" placeholder="Your Email" 
                    className="w-full border-2 border-gray-200 px-4 py-2 rounded-lg
                    outline-none focus:border-green-600 transition-colors"/>
                </div>
                <input type="text" placeholder="Subject"
                className="w-full border-2 border-gray-200 px-4 py-2 rounded-lg 
                outline-none focus:border-green-600 transition-colors"/>
                
                <textarea placeholder="Your Message" 
                className="w-full h-30 border-2 border-gray-200 px-4 py-2 rounded-lg 
                outline-none focus:border-green-600 transition-colors resize-none">
                </textarea>
                <button className="bg-green-700 text-white px-6 py-3 rounded-lg 
                 outline-none tracking-wide hover:bg-green-800 hover:scale-105
                 transition-all cursor-pointer ">
                    Send Message
                </button>
            </form>
        </div>
    </section>
    </>
  )
}
