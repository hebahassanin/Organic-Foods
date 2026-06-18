import img1 from "../assets/images/OfferSectionBg/bg1.jpg";
import img2 from "../assets/images/OfferSectionBg/bg2.jpg";
import img3 from "../assets/images/OfferSectionBg/bg3.jpg";

export default function OffersSection() {
  return (
    <>
      <div className="mb-50 grid grid-cols-2 gap-4 h-100">

  {/* Big image */}
  <div className=" col-span-1 row-span-2 h-full bg-cover bg-center
   rounded-xl flex flex-col justify-center text-white pl-12 "  style={{backgroundImage: `url(${img1})`}}>
   
    <h3 className="text-3xl font-bold">Items on SALE</h3>
    <p className="my-2 text-xl">Discounts up to 30%</p>
    <a href="#" className=" text-xl font-bold relative
    after:content-['']
    after:absolute
    after:left-0
    after:bottom-0
    after:w-0
    after:h-0.5
    after:bg-white
    after:transition-all
    after:duration-300
    hover:after:w-20">Shop Now</a>
    
  </div>

  {/* Top right */}
  <div className="relative">
    <img
      src={img2}
      className="w-full h-full object-cover rounded-xl"
    />
    <div className="absolute bottom-4 left-4 text-white">
      <h3 className="text-lg font-semibold">Offer 1</h3>
    </div>
  </div>

  {/* Bottom right */}
  <div className="relative">
    <img
      src={img3}
      className="w-full h-full object-cover rounded-xl"
    />
    <div className="absolute bottom-4 left-4 text-white">
      <h3 className="text-lg font-semibold">Offer 2</h3>
    </div>
  </div>

</div>
    </>
  )
}
