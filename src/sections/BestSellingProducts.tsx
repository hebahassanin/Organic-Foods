import Header from "../components/Header";
import product1 from "../assets/images/ProductsImg/product1.png";
import product2 from "../assets/images/ProductsImg/product2.png";
import product3 from "../assets/images/ProductsImg/product3.png";
import product4 from "../assets/images/ProductsImg/product4.png";
import product5 from "../assets/images/ProductsImg/product5.png";
import product6 from "../assets/images/ProductsImg/product6.png";
import product7 from "../assets/images/ProductsImg/product7.png";
import product8 from "../assets/images/ProductsImg/product8.png";
import product9 from "../assets/images/ProductsImg/product9.png";
import product10 from "../assets/images/ProductsImg/product10.png";
import product11 from "../assets/images/ProductsImg/product11.png";

// import ProductCard from "../components/ProductCard";
import Rating from "../components/Rating";


export default function BestSellingProducts() {

    const products = [
        { id: 1, image: product1, title: "Wheat Sandwich Bread", price: 18 , discount:10},
        { id: 2, image: product2, title: "Whole Grain Oatmeal", price: 50, discount:10 },
        { id: 3, image: product3, title: "Cheddar Cheese", price: 12, discount:10 },
        { id: 4, image: product4, title: "Organic Baby Spinach", price: 18, discount:10 },
        { id: 5, image: product5, title: "Organic Fresh Producet", price: 18, discount:10 },
        { id: 6, image: product6, title: "Fresh Salmon", price: 18, discount:10 },
        { id: 7, image: product7, title: "Italian Spaghetti Pasta", price: 18, discount:10 },
        { id: 8, image: product8, title: "Granny Smith Apples", price: 18, discount:10 },
        { id: 9, image: product9, title: "Organic Milk", price: 18, discount:10 },
        { id: 10, image: product10, title: "Greek Yogurt", price: 18, discount:10 },
        { id: 11, image: product11, title: "pets food", price: 18, discount:10 },
    ]

    

    

  return (
    <>
        <div className="my-14">
            <Header title="Best Selling Products"/>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product)=>{
                    const finalPrice = product.price - (product.price * product.discount / 100);
                    return (
                        // <ProductCard key={product.id} product={product} />

                     <div className="p-5 flex flex-col items-center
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

                )})}
            </div>
        </div>
    </>
  )
}
