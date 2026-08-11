import logo from '../assets/images/footerLogo.jpeg';
import { FaFacebookF, FaPhoneAlt } from "react-icons/fa";
import { TbBrandTwitter } from "react-icons/tb";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineEmail } from 'react-icons/md';
import { LuClock3 } from 'react-icons/lu';

export default function Footer() {
  return (
    <>
    <footer className="bg-black text-white  mt-10 py-10">
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mb-2 gap-8 container
         mx-auto px-10'>
        <div>
            <img src={logo} alt="logo" className='-mt-10 -ml-8' />
            <h3 className='mb-5 text-gray-500 text-lg'>
                Fresh organic food delivered to your doorstep. Healthy
                natural, and sustainably sourced.
            </h3>
            <ul className='flex gap-3'>
                <li className='p-3 rounded-full text-gray-500 bg-gray-100
                 hover:text-white hover:bg-green-600 transition'>
                    <a href='#'><FaFacebookF /></a>
                </li>
                <li className='p-3 rounded-full text-gray-500 bg-gray-100
                 hover:text-white hover:bg-green-600 transition'>
                    <a href='#'><TbBrandTwitter /></a>
                </li>
                <li className='p-3 rounded-full text-gray-500 bg-gray-100
                 hover:text-white hover:bg-green-600 transition'>
                    <a href='#'><FaYoutube /></a>
                </li>
                <li className='p-3 rounded-full text-gray-500 bg-gray-100
                 hover:text-white hover:bg-green-600 transition'>
                    <a href='#'><FaInstagram /></a>
                </li>
            </ul>
        </div>

        <div className='ml-2'>
            <h3 className='font-bold text-xl mb-2'>Quick Links</h3>
            <ul className='text-gray-500 text-lg'>
                <li>
                    <Link to="/">Home</Link>
                </li>

                <li className="my-1">
                    <Link to="/products">Products</Link>
                </li>

                <li>
                    <Link to="/categories">Categories</Link>
                </li>

                <li className="my-1">
                    <Link to="/about">About Us</Link>
                </li>

                <li>
                    <Link to="/contact">Contact Us</Link>
                </li>
                
            </ul>
        </div>

        <div>
            <h3 className='font-bold text-xl mb-2'>Customer Support</h3>
            <ul className='text-gray-500 text-lg'>
                <li><a href="#">FAQ</a></li>
                <li className='my-1'><a href="#">Shipping & Delivery</a></li>
                <li className='mb-1'><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
            </ul>
        </div>

        <div>
            <h3 className='font-bold text-xl mb-2'>Contact Info</h3>
            <ul className='text-gray-500 text-lg'>
                <li className='flex items-center gap-2'><FaLocationDot /><span> Cairo, Egypt</span></li>
                <li className='flex items-center gap-2 my-1'><FaPhoneAlt /><span> +20 100 123 4567</span></li>
                <li className='flex items-center  gap-2 mb-1'><MdOutlineEmail /><span> hello@organicfood.com</span></li>
                <li className='flex items-center gap-2'><LuClock3 /><span> Sun-Thur: 9:00AM-8:00PM</span></li>
            </ul>

        </div>

        {/* <div>
            <h3 className='font-bold text-xl mb-2'>Subscribe Us</h3>
            <p className='text-gray-500 text-lg mb-2'>
             Subscribe to our newsletter to get updates about our grand offers.
            </p>
            <form className='flex mt-4'>
            <input type="email" placeholder='Enter Your Email'
             className='flex-1 p-2 border border-gray-300 rounded-l-lg outline-none'/>
            <button type="submit" className="bg-[#212529] text-white p-3 
                 rounded-r-lg font-medium hover:bg-[#424649] transition cursor-pointer">
                Subscribe
            </button>
            </form>
        </div> */}

        </div>
        <hr className='mt-7 mb-5 text-gray-400'/>
        <div className='container mx-auto px-10 text-center'>
            <p className='text-gray-500'>&copy; 2026 Organic Food. All rights reserved.
             Designed & Developed by Heba Hassanin.
            </p>

        </div>


    </footer>
    </>
  )
}
