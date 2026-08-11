import logo from '../assets/images/logo.svg';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
    const links = [
        { name: "Home", path: "/home" },
        { name: "Products", path: "/products" },
        { name: "Categories", path: "/categories" },
        { name: "About Us", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];
  return (
    <>
       <nav className='flex justify-between items-center fixed 
            top-0 left-0 w-full bg-white py-4 pr-8 z-50 shadow-md'>
            <div className='ml-20'>
                <img src={logo} alt="logo"/>
            </div>
            <ul className='flex gap-6 mr-6'>
                {links.map((link)=>(
                    <li key={link.path}>
                        <NavLink to={link.path} className={({isActive})=>`text-xl transition 
                        ${isActive ? "text-green-500": "text-black"}`}>
                            {link.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
       </nav>
    </>
  )
}
