import type { ProductProps } from "../types";
import Rating from "./Rating";

export default function ProductCard({ product }: { product: ProductProps }) {
  const finalPrice = product.price - (product.price * product.discount) / 100;

  return (
    <div className="border rounded-2xl border-gray-200 mb-3 overflow-hidden shadow-md
     hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
      <img src={product.image} alt={product.title} className="w-full h-60 object-cover 
       rounded-t-2xl hover:scale-115 transition-all duration-300" />
      <div className="p-5 flex flex-col items-center justify-center">
        <h3 className="capitalize text-xl font-medium">{product.title}</h3>
        <Rating rating={product.rating} />
        
       {/* check if discount is greater than 0 or not */}
        {product.discount > 0 ?(
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lg text-gray-500 line-through">${product.price}</span>
            <span className="text-lg font-bold">${finalPrice.toFixed(0)}</span>
            <span className="text-lg text-gray-500 border border-gray-300 px-2 py-1 rounded">
              {product.discount}% off
            </span>
          </div>
        ):(
          <h4 className="text-lg font-bold mb-4">${product.price}</h4>
        )}
        
        <button className="w-full text-lg tracking-wide text-white 
          font-semibold bg-green-600 border rounded-xl py-3 hover:bg-green-700
          transition-colors duration-300 cursor-pointer">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
