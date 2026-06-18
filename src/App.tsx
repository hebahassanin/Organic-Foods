import Navbar from "./components/Navbar"
import BestSellingProducts from "./sections/BestSellingProducts"
import CategorySection from "./sections/CategorySection"
import HeroSection from "./sections/HeroSection"
import "./App.css";
import FeaturedProductes from "./sections/FeaturedProductes";
import PopularProductsSection from "./sections/PopularProductsSection";
import OffersSection from "./sections/OffersSection";

function App() {

  return (
    <>
    
    <Navbar/>
    <HeroSection/>
    <div className="container mx-auto px-10">
      <CategorySection/>
      <BestSellingProducts/>
      <OffersSection/>
      <FeaturedProductes/>
      <PopularProductsSection/>
      </div>
    </>
  )
}

export default App
