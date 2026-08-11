import Header from "../../components/Header";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";
// import Rating from "../components/Rating";

export default function BestSellingProducts() {

    const bestSellingProducts = products.filter((product) =>
         product.features?.includes("best-selling"));
  return (
    <>
        <div className="my-14">
            <Header title="Best Selling Products"/>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {bestSellingProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    </>
  )
}
