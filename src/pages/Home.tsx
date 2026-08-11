import BestSellingProducts from "../sections/home/BestSellingProducts";
import CategorySection from "../sections/home/CategorySection";
import FeaturedProductes from "../sections/home/FeaturedProductes";
import HeroSection from "../sections/home/HeroSection";
import JustArrivedProductsSection from "../sections/home/JustArrivedProductsSection";
import NewsLetterSection from "../sections/home/NewsLetterSection";
import OffersSection from "../sections/home/OffersSection";
import PopularProductsSection from "../sections/home/PopularProductsSection";


export default function Home() {
  return (
    <>
    <HeroSection/>
    <div className="container mx-auto px-10">
      <CategorySection/>
      <BestSellingProducts/>
      <OffersSection/>
      <FeaturedProductes/>
      <NewsLetterSection/>
      <PopularProductsSection/>
      <JustArrivedProductsSection/>
    </div>
    </>
  )
}

