import vegetablesImg from "../../assets/images/OfferSectionBg/vegetables-banner.jpeg";
import breakfastImg from "../../assets/images/OfferSectionBg/breakfast-banner.jpeg";
import beveragesImg from "../../assets/images/OfferSectionBg/drinks-banner.jpeg";

import OfferCard from "./OfferCard";

export default function OffersSection() {
  return (
    <>
     <section className="container mx-auto px-3 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:h-120">
        {/* left */}
        <div className="md:row-span-2">
          <OfferCard large image={vegetablesImg} title="Fresh Vegetables" subtitle="Hand-picked from local farms"
           offer="UP TO 30% OFF" buttonText="Shop Vegetables" link="/products?category=vegetables" />
        </div>

        {/* Right Top */}
      <OfferCard image={breakfastImg} title="Healthy Brakfast Bundle" subtitle="Milk + Cheese + Yogurt"
       offer="SAVE 25%" buttonText="Shop Bundle" link="/products?category=dairy" />

      {/* Right Bottom*/}
      <OfferCard image={beveragesImg} title="Fresh Beverage Deals" subtitle="Juices & Healthy Drinks"
       offer="BUY 2 GET 1 FREE" buttonText="Shop Beverages" link="/products?category=beverages" />
      </div>

      
        

     </section>
    </>
  )
}
