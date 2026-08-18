import logo from '../assets/images/logo.svg';
import { Link, NavLink } from 'react-router-dom';
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';

export default function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const links = [
        { name: "Home", path: "/home" },
        { name: "Products", path: "/products" },
        { name: "Categories", path: "/categories" },
        { name: "About Us", path: "/about" },
        { name: "Contact", path: "/contact" },
      ];

  return (
    <>
       <nav className='fixed top-0 left-0 w-full bg-white py-4 px-10 z-50 shadow-md'>
            <div className='flex justify-between items-center '>
                <div className='ml-2 md:mx-8'>
                    <Link to="/home">
                        <img src={logo} alt="Organic food logo" className='cursor-pointer'/>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <ul className='hidden md:flex gap-6 mr-6'>
                    {links.map((link)=>(
                        <li key={link.path}>
                            <NavLink to={link.path} className={({isActive})=>`text-xl transition duration-300
                            ${isActive ? "text-green-500": "text-black"}`}>
                                {link.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

            

                    {/* Cart + Menu */}
                <div className="flex items-center gap-5">

                    <NavLink to="/cart" className="relative">
                        <FaShoppingCart
                            className="text-2xl text-gray-700
                            hover:text-green-600 transition"
                        />

                        <span className="absolute -top-3 -right-3
                            bg-green-600 text-white text-xs
                            w-5 h-5 rounded-full
                            flex items-center justify-center">
                            0
                        </span>
                    </NavLink>

                    {/* Mobile Menu Button */}
                    <button
                    className="md:hidden text-3xl"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <IoMdClose /> : <IoMdMenu />}
                    </button>


                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <ul className="md:hidden flex flex-col gap-4 mt-5 pb-3 w-2xl">
                {links.map((link) => (
                    <li key={link.path}>
                    <NavLink
                        to={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={({ isActive }) =>
                        `text-lg transition duration-300 
                        ${isActive ? "text-green-500" : "text-black" }` }>
                         {link.name}
                    </NavLink>
                    </li>
                ))}
                </ul>
            )}

        


            
       </nav>
    </>
  )
}
