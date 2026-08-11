import { useState } from "react";
import { categories } from "../../data/categories";
import { products } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import { useSearchParams } from "react-router-dom";


export default function ProductsList() {
    /* get the category from the url query params 
    and set it to the selectedCategory state */
    const [searchParams] = useSearchParams();

    /* set the selectedCategory state to the category 
    from the url query params or "all" if no category is selected */
    // if there isn't params , category is all .
    const [selectedCategory ,setSelectedCategory] = useState(
        searchParams.get("category") || "all"
    );
    const [maxPrice, setMaxPrice] = useState(30);
    

    // const filteredProducts = 
    //     selectedCategory === "all" 
    //     ? products 
    //     : products.filter (product => product.category === selectedCategory)

    const filteredProducts =
        products.filter((product)=>{
         const matchCategory = selectedCategory ==="all" || product.category === selectedCategory;

         const matchPrice = product.price <= maxPrice;

         return matchCategory && matchPrice
         } );
  return (
    <>
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 container mx-auto 
         px-4 sm:px-6 lg:px-10 py-10'>
            <div className="lg:col-span-1 md:sticky lg:top-24 h-fit
             border border-gray-200 rounded-xl px-7 py-5 bg-white shadow-sm">
                <h2 className="text-2xl font-semibold mb-4">Filters</h2>
                <h3 className="text-xl font-semibold mb-3">Categories</h3>
                <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="category" value="all" className="accent-green-600" 
                         checked={selectedCategory === "all"} 
                         onChange={(e)=> setSelectedCategory(e.target.value)} />
                        <span className="capitalize">All Categories</span>
                    </label>

                    {categories.map((category)=>(
                        <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="category" value={category.slug} className="accent-green-600"
                              checked={selectedCategory === category.slug}
                              onChange={(e)=> setSelectedCategory(e.target.value)}/>
                            <span className="capitalize">{category.title}</span>
                        </label>

                    ))}
                </div>

                <h3 className="text-xl font-semibold mt-8 mb-3">Price Range</h3>
                <div className="flex justify-between mb-2 text-sm">
                    <span>$1</span>
                    <span>${maxPrice}</span>
                </div>
                <input type="range" min="1" max="30" value={maxPrice}
                 onChange={(e)=> setMaxPrice(Number(e.target.value))}
                 className="w-full accent-green-600"/>

            </div>

            <div className="lg:col-span-3">
                <h2 className="text-3xl font-bold mb-7">Products</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredProducts.map((product)=>(
                       <ProductCard key={product.id} product={product} />
                    ))}
                    </div>
                </div>

        </div>
    </>
  )
}
