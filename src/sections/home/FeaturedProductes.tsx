
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';

import Header from "../../components/Header";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";


export default function FeaturedProductes() {

    const featuredProducts = products.filter((product) =>
        product.features?.includes("featured"));


  return (
    <>
         <div className="my-14 relative">
           
                <Header title="Featured Products"/>
        
                {/* Navigation Buttons */}
                <button className="category-next absolute right-1 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer
                  p-1.5 rounded-full transition-all duration-300 hover:bg-[#69a454] hover:text-white hover:shadow-md">
                  <IoIosArrowForward size={30}/>
                </button>
                <button className="category-prev absolute left-1 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer
                  p-1.5 rounded-full transition-all duration-300 hover:bg-[#69a454] hover:text-white hover:shadow-md">
                  <IoIosArrowBack size={30}/>
                </button>
        
                <Swiper
                  spaceBetween={20}
                  slidesPerView={4}
                  loop={true}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  modules={[Autoplay,Navigation]}
                  navigation={{
                    nextEl:".category-next",
                    prevEl:".category-prev"
                  }}
                    
                  breakpoints={{
                    0:{ slidesPerView: 1 },
                    640: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 }
                  }}>
        
                  {featuredProducts.map((product) => (
                      <SwiperSlide key={product.id}>
                        <ProductCard product={product} />
                    </SwiperSlide>
                  ))}
                
                </Swiper>
              </div>
    </>
  )
}
