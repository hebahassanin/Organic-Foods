import { FaLeaf, FaTruck, FaUsers } from "react-icons/fa";
import { FaShield } from "react-icons/fa6"


export default function WhyChooseUs() {

    const data = [
  {
    id:1,
    title: "100% Organic Products",
    description: "All our products are natural, fresh and chemical-free.",
    icon: <FaLeaf />,
  },
  {
    id:2,
    title: "Fast & Fresh Delivery",
    description: "we deliver your order quickly and keep it fresh to your door.",
    icon: <FaTruck />,
  },
  {
    id:3,
    title: "Quality Guaranteed",
    description: "we ensure the highest quality in every product we deliver.",
    icon: <FaShield />,
  },
  {
    id:4,
    title: "Trusted by Thousands",
    description: "Thousands of happy customers trust us for healthy living.",
    icon: <FaUsers />,
  },
];


  return (
    <>
    <section className='my-10'>
        <div className="text-center mb-7">
            <p className='text-green-600 uppercase font-semibold'>Why choose us</p>
            <h2 className="text-3xl font-bold capitalize mt-2">Why choose us</h2>
        </div>

        <div className="container mx-auto px-10 grid grid-cols-1
         sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {data.map((item)=>(
            <div key={item.id} className="group relative overflow-hidden text-center max-w-sm border-2
             border-gray-200 p-8 rounded-xl shadow-sm transition-all duration-500
             hover:-translate-y-2 hover:border-green-600 mb-2">

              {/* Background overlay */}
              <div className="absolute top-0 left-0 w-0 h-0 bg-green-600 transition-all
               duration-400 group-hover:border-green-600 group-hover:w-full group-hover:h-full">
              </div>

              <div className="flex justify-center mb-5">
                <div className="relative z-10 w-16 h-16 rounded-full bg-gray-100
                flex items-center justify-center
                transition-all duration-500 group-hover:bg-white">
                    <span className="text-green-600 text-3xl">
                    {item.icon}
                    </span>
                </div>
              </div>
                    
              <h2 className="relative z-10 text-xl font-bold capitalize
                transition-colors duration-500 group-hover:text-white">
                {item.title}
              </h2>
              <p className="relative z-10 text-gray-600 mt-3 leading-7
                transition-colors duration-500 group-hover:text-white">
                {item.description}
              </p>
            
            </div>

          ))}

            

        </div>

    </section>
    </>
  )
}
