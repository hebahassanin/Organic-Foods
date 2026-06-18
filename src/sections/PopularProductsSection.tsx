
import product1 from "../assets/images/ProductsImg/product15.png";
import product2 from "../assets/images/ProductsImg/product16.png";
import product3 from "../assets/images/ProductsImg/product17.png";
import product4 from "../assets/images/ProductsImg/product18.png";
import product5 from "../assets/images/ProductsImg/product19.png";
import product6 from "../assets/images/ProductsImg/product20.png";
import product7 from "../assets/images/ProductsImg/product21.png";
import product8 from "../assets/images/ProductsImg/product10.png";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Rating from "../components/Rating";
import Header from "../components/Header";

export default function PopularProductsSection() {

     const products = [
        { id: 1, image: product1, title: "Mashroum",  price: 40, discount:10 },
        { id: 2, image: product2, title: "Lettuce", price: 33, discount:10 },
        { id: 3, image: product3, title: "Bread", price: 22, discount:10 },
        { id: 4, image: product4, title: "Fruit Cocktail", price: 28, discount:10},
        { id: 5, image: product5, title: "Fresh Juice", price: 38, discount:10 },
        { id: 6, image: product6, title: "Fresh Juice", price: 40, discount:10 },
        { id: 7, image: product7, title: "Fresh Juice", price: 33, discount:10 },
        { id: 8, image: product8, title: "Greek Style Plain Yogurt", price: 24 , discount:10 },
        
    ]

  return (
    <>
        <div className="my-14 relative">
                   
                        <Header title="Most Popular Products"/>
                
                        {/* Navigation Buttons */}
                        <button className="popular-next absolute right-1 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer
                          p-1.5 rounded-full transition-all duration-300 hover:bg-[#69a454] hover:text-white hover:shadow-md">
                          <IoIosArrowForward size={30}/>
                        </button>
                        <button className="popular-prev absolute left-1 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer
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
                            nextEl:".popular-next",
                            prevEl:".popular-prev"
                          }}
                            
                          breakpoints={{
                            0:{ slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 4 }
                          }}>
                
                          {products.map((product) => {
                            const finalPrice = product.price - (product.price * product.discount / 100);
                            return (
                              <SwiperSlide key={product.id}>
                                <div  className="flex flex-col items-center p-5 my-4
                                 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
                                  <img src={product.image} alt={product.title} className="mb-4 w-50 h-50"/>
                                              <h3 className="text-center text-xl font-medium">{product.title}</h3>
                              
                                            <Rating rating={4} />
                                
                                            <div className="flex items-center gap-3">
                                                {/* Price before discount */}
                                                <span className="text-lg text-gray-500 line-through">${product.price}</span>
                                
                                                {/* Final price after discount */}
                                                <span className="text-lg font-bold">${finalPrice.toFixed(0)}</span>
                                
                                                {/* Discount */}
                                                <span className="text-lg text-gray-500 border border-gray-300 px-2 py-1 rounded">
                                                    {product.discount}% off
                                                </span>
                                            </div>
                              </div>
                            </SwiperSlide>
                          )})}
                        
                        </Swiper>
                      </div>
    </>
  )
}
