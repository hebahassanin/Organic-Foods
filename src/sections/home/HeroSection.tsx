import { useNavigate } from 'react-router-dom'
import heroImg from '../../assets/images/heroImage.png'

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <>    
      <section className="pt-40 pb-10  px-5 md:pl-20 min-h-[500px] md:min-h-[600px]
       bg-cover bg-center bg-no-repeat" 
        style={{backgroundImage: `url(${heroImg})`}}>
          
        <div className="inline-flex items-center gap-2 bg-[#e8f3e3] text-[#69a454] px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-[#69a454] rounded-full"></span>
          <span className="text-sm font-semibold tracking-wide uppercase">
            100% Natural & Organic
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl leading-[1.2]">
          <span className='text-[#69a454] font-bold '>Organic </span> 
          <span className='text-black/90'>Foods</span> 
          <br/> 
          <span className='text-black/90'>at your Doorsteps</span>
        </h2>
        <div className='flex gap-3 mt-10 '>
          <button className="bg-green-700 uppercase text-xl text-white px-6 py-3 
            rounded-full cursor-pointer  hover:bg-green-800 transition duration-300"
            onClick={()=>navigate('/products')}>
            Start shopping
          </button>
        </div>
        
      </section>
    </>
  )
}
