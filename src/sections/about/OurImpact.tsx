
import { FaAward } from "react-icons/fa"
import { HiUserGroup } from "react-icons/hi"
import { MdAgriculture } from "react-icons/md"
import { PiBasketFill } from "react-icons/pi"


export default function OurImpact() {
    const data = [
        {
            id:1,
            icon:<HiUserGroup />,
            number: 5000,
            suffix: "+",
            title: "Happy Customers",
        },
        {
            id:2,
            icon:<PiBasketFill/>,
            number: 200,
            suffix: "+",
            title: "Organic Products",
        },
        {
            id:3,
            icon:<MdAgriculture/>,
            number: 50,
            suffix: "+",
            title: "Local Farmers",
        },
        {
            id:4,
            icon:<FaAward/>,
            number: 10,
            suffix: "+",
            title: "Years of Experience",
        }
    ]
  return (
    <>
        <section className='container mx-auto pl-10 grid grid-cols-1 sm:grid-cols-2
         lg:grid-cols-4 gap-6 my-15'>
          
          {data.map((item)=>(
            <div key={item.id} className='flex flex-col items-center 
             justify-center bg-[#f5f5f5] p-10 rounded-lg shadow-md mb-2'>
                <div className='text-5xl text-green-600 mb-5'>{item.icon}</div>
                <h2 className='text-3xl text-black/90 font-bold mb-2'>
                 {item.number}
                </h2>
                <p className='text-lg font-medium uppercase'>
                 {item.title}
                </p>
            </div>
          ))}
         
        </section>
    </>
  )
}
