import heroImg from '../../assets/images/hero.jpg'

export default function HeroSection() {
  return (
    <>    
      <section className="pt-40 pb-10  pl-20  h-auto bg-cover bg[position:center_bottom] bg-no-repeat" 
        style={{backgroundImage: `url(${heroImg})`}}>
        <h2 className="text-7xl leading-[1.2]">
          <span className='text-[#69a454] font-bold '>Organic </span> 
          <span className='text-black/90'>Foods</span> 
          <br/> 
          <span className='text-black/90'>at your </span>
          <br/>
          <span className='font-bold text-black/90'>Doorsteps</span> 
        </h2>
        <div className='flex gap-3 mt-10 '>
          <button className="bg-[#69a454] uppercase text-xl text-white px-6 py-3 
            rounded-full cursor-pointer  hover:bg-green-700 transition duration-300">
            Start shopping
          </button>
          <button className="bg-[#232020] uppercase text-xl text-white px-6 py-3 
            rounded-full cursor-pointer  hover:bg-[#393737] transition duration-300">
            join now
          </button>
        </div>
        
      </section>
    </>
  )
}
