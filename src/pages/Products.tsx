import PageHero from "../components/PageHero";
import heroImg from "../assets/images/ProductsImage/heroImg.jpeg";
import ProductsList from "../sections/products/ProductsList";


export default function Products() {
  return (
    <>
      <PageHero title="Our Products" subtitle="Our Products" 
      description="Discover our range of fresh, organic and healthy products for your daily life"
      image={heroImg}/>
      <ProductsList/>
    </>
  )
}
