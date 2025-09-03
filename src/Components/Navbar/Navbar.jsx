import React, { useEffect, useState } from 'react';
import { FaHeart } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoSearchSharp } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";
const Navbar = () => {
    const [menu, SetMenu] = useState('Home');
    const [showMenu, setShowMenu] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const toggleMenu = ()=>{
        setShowMenu(!showMenu);
    }
    useEffect (()=>{
        const handIsScroll = ()=>{
            setIsScrolled(window.scrollY > 10 )
        }
        window.addEventListener("scroll", handIsScroll);
        return ()=> window.removeEventListener("scroll", handIsScroll);
    }, {})
  return (
    <div className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'shadow-lg' : null}`}>
        <nav className='max-w-6xl mx-auto px-10 md:h-[14vh] h-[12vh] items-center flex justify-between'>
        <div className="logo-design"><a href="#" className='text-3xl font-bold '>Gr<span className='text-orange-500 uppercase'>O</span>cify</a></div>
        <div className="menu-design">
            <ul className='md:flex items-center  gap-x-10 hidden'>
                <li onClick={()=>{SetMenu("Home")}}><a href="/home" className='font-semibold tracking-wide text-orange-500 '>Home</a></li>
                <li onClick={()=>{SetMenu("about")}}><a href="/about" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-500'>About Us</a></li>
                <li><a href="/process" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-500'>Process</a></li>
                <li><a href="/contact" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-500'>Contact Us</a></li>
            </ul>
        </div>
         <div className='right-side flex items-center gap-x-5'>
            <div className='md:flex p-1 border-2 border-orange-500 rounded-full hidden'>
                <input type="text" name='text' id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-none'/>
                <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl cursor-pointer'><IoSearchSharp /></button>
            </div>
            <a href="#" className='text-zinc-800 text-2xl'><FaHeart /></a>
            <a href="#" className='text-zinc-800 text-2xl'><RiShoppingBag4Fill /></a>
            <a href="#" className='text-zinc-800 text-2xl md:hidden' onClick={toggleMenu}><TbMenu2 /></a>
         </div>
         
             <ul className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl rounded-xl p-10 items-center  gap-x-10 md:hidden absolute top-30 -left-full  transform -translate-x-1.2 transition-all duration-500 shadow-xl ${showMenu ? 'left-12': ""}`}>
                <li><a href="#" className='font-semibold tracking-wide text-orange-500 '>Home</a></li>
                <li><a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-500'>About Us</a></li>
                <li><a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-500'>Process</a></li>
                <li><a href="#" className='font-semibold tracking-wide text-zinc-800 hover:text-orange-500'>Contact Us</a></li>
            <li className='flex p-1 border-2 border-orange-500 rounded-full md:hidden'>
                <input type="text" name='text' id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-none'/>
                <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl cursor-pointer'><IoSearchSharp /></button>
            </li>
            </ul>
         
        </nav>
    </div>
)}
export default Navbar;