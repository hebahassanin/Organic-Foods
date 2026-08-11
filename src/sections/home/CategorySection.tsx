import Header from "../../components/Header";
// import img1 from "../../assets/images/categoryImg/category1.jpg";
// import img2 from "../../assets/images/categoryImg/category2.jpg";
// import img3 from "../../assets/images/categoryImg/category3.webp";
// import img4 from "../../assets/images/categoryImg/category4.jpg";
// import img5 from "../../assets/images/categoryImg/category5.jpg";
// import img6 from "../../assets/images/categoryImg/category6.jpg";
// import img7 from "../../assets/images/categoryImg/category7.jpg";
// import img8 from "../../assets/images/categoryImg/category8.jpg";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { categories } from "../../data/categories";



export default function CategorySection() {
    // const categories = [
    //   {
    //     id:1,
    //     image: img1,
    //     title: "Fruits"
    //   },
    //   {
    //     id:2,
    //     image: img2,
    //     title: "Breads & Sweets"
    //   },
    //   {
    //     id:3,
    //     image: img3,
    //     title: "Beverages"
    //   },
    //   {
    //     id:4,
    //     image: img4,
    //     title: "Oils"
    //   },
    //   {
    //     id:5,
    //     image: img5,
    //     title: "Meat & Seafood"
    //   },
    //   {
    //     id:6,
    //     image: img6,
    //     title: "Vegetables"
    //   },
    //   {
    //     id:7,
    //     image: img7,
    //     title: "Eggs & Dairy"
    //   },
    //   {
    //     id:8,
    //     image: img8,
    //     title: "Bakery & Snacks"
    //   }
    // ]
  return (
    <>

      <div className="my-14 relative">
   
        <Header title="Categories"/>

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

          {categories.map((category) => (  
            <SwiperSlide key={category.id}>
              <div  className="flex flex-col items-center">
                <img src={category.image} alt={category.title} 
                className="rounded-full mb-4 w-45 h-45 object-cover border-2 border-gray-200" />
                <h4 className="text-center text-xl font-medium">{category.title}</h4>
              </div>
            </SwiperSlide>
          ))}
        
        </Swiper>
      </div>
    
    </>
  )
}
