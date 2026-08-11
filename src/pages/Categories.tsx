import PageHero from "../components/PageHero";
import heroImg from "../assets/images/categoryImg/HeroImg.jpeg";
import CategoriesSection from "../sections/categories/CategoriesSection";

export default function Categories() {
  return (
    <>
    <PageHero title="Categories" subtitle="Shop by Category" image={heroImg} 
    description={`Browse our product categories and find exactly what you
     need if you're looking for something specific. there are many options to choose from.`}/>

    <CategoriesSection/>
    </>
  )
}
