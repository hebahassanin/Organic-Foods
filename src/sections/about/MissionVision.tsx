
import { FaBullseye, FaEye } from 'react-icons/fa'

export default function MissionVision() {
    const data=[
        {id:1,
        title:"Our Mission",
        description:`To provide fresh, healthy, and affordable organic food while promoting 
          sustainable farming and protecting the environment.`,
        icon: <FaBullseye size={34}/>
        },
        {id:2,
        title:"Our Vision",
        description:`To become the most trusted destination for organic products 
            and inspire healthier lifestyles for communities everywhere.`,
        icon: <FaEye size={34}/>
        },


    ]
  return (
    <>
    <section className='container mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-10 my-15'>
        {data.map((item)=>(
        <div key={item.id} className='flex gap-8 items-center px-8 py-8 bg-gray-100 rounded-xl shadow-sm'>
            <div className='w-20 h-20 bg-green-600 rounded-full  text-white 
            flex items-center justify-center shrink-0'>
                {item.icon}
            </div>
            <div className='max-w-md'>
                <h2 className='text-2xl font-bold'>{item.title}</h2>
                <p className='text-gray-600 mt-3 leading-7'>
                    {item.description}
                </p>
            </div>
            

        </div>
        ))}

    </section>
    </>
  )
}
