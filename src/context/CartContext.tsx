import { createContext, useState, type ReactNode } from "react";
import type { CartItem } from "../types/cart";


type CartProviderProps = {
    children: ReactNode;
}

type CartContextType = {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addToCart: (product: CartItem) => void;
};

export const CartContext = createContext<CartContextType | null>(null);

export default function CartProvider({children}: CartProviderProps){

    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (product: CartItem) => {
        setCart((prevCart) => {

            const existingProduct = prevCart.find(
            (item) => item.id === product.id
            );

            if (existingProduct) {
            return prevCart.map((item) =>
                item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
            }

            return [...prevCart, { ...product, quantity: 1 }];
        });
    };



    return(
        <CartContext.Provider value={{cart, setCart, addToCart}}>
            {children}
        </CartContext.Provider>
    )

}