import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa"


export default function ContactInfo() {
    const contactData = [
        {
            id:1,
            title: "Address",
            description: "123 Organic Street, Green City, Country",
            icon: <FaMapMarkerAlt />,
        },
        {
            id:2,
            title: "Phone",
            description: "+20 100 123 4567",
            icon: <FaPhone />,
        },
        {
            id:3,
            title: "Email",
            description: "info@organicfoods.com",
            icon: <FaEnvelope />,
        },
        {
            id:4,
            title: "Working Hours",
            description: "Sun-Thu: 9AM - 6PM, Fri: 9AM - 8PM, Fri-Sat: Closed",
            icon: <FaClock />,
        }
    ]
  return (
    <>
        <section>
            <div className="container mx-auto px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {contactData.map((item)=>(
                    <div key={item.id} className="flex  items-center border-2 border-gray-200 px-8 py-4
                     rounded-xl shadow-sm relative -translate-y-1/2 bg-white mb-5">
                        <div className="w-12 h-12 bg-green-600 rounded-full 
                         flex items-center justify-center text-white shrink-0">
                            {item.icon}
                        </div>
                        <div className="ml-4 max-w-md">
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-gray-600">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    </>
  )
}
