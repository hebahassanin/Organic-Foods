
import { Link } from 'react-router-dom'
import type { OfferCardProps } from '../../types'

export default function OfferCard({ title, subtitle, offer, buttonText, image, large =false, link }
    : OfferCardProps) {
  return (

    // offer card component with image, title, subtitle, offer, 
    // button text and large prop to make it larger
    <div className={`relative overflow-hidden rounded-2xl ${large ? 'h-full' : 'h-full'}`}>
        <img src={image} alt={title} className='absolute inset-0 w-full h-full object-cover' />

        {/* Overlay */}
        <div className='absolute inset-0  bg-black/15'></div>

        <div className='absolute inset-0 flex flex-col justify-center h-full  pl-8 z-10 max-w-xs'>
            <h2 className='text-white text-2xl font-bold mt-2 mb-1 tracking-wide '>{title}</h2>
            <p className='text-orange-600 text-xl font-semibold'>{subtitle}</p>
            <span className='text-green-500 text-2xl uppercase font-bold my-6'>{offer}</span>
            <Link to={link} className='bg-white text-md capitalize text-green-600 hover:bg-green-600 hover:text-white transition-all
             duration-300 w-fit py-3 px-6 rounded-xl font-semibold cursor-pointer'>
                {buttonText}
            </Link>
        </div>

    </div>
  )
}
