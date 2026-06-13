import { useState } from 'react';
import logo from '../assets/images/logo.svg';

export default function Navbar() {
    const links = ['Home', 'About', 'Services', 'Contact', 'Blog'];
    const [active, setActive] = useState('Home');
  return (
    <>
       <nav className='flex justify-between items-center fixed 
            top-0 left-0 w-full bg-white py-4 pr-8 z-50 shadow-md'>
            <div className='ml-20'>
                <img src={logo} alt="logo"/>
            </div>
            <ul className='flex gap-6 mr-6'>
                {links.map((link,index)=>(
                    <li className={`cursor-pointer transition text-xl  
                        ${active === link ? "text-green-500" : "text-black"}`} 
                        onClick={()=> setActive(link)} key={index}>
                        {link}
                    </li>
                ))}
            </ul>
       </nav>
    </>
  )
}
