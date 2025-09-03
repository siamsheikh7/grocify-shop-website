import React from 'react';
import { FaArrowRight } from "react-icons/fa6";

const Footer = () => {
  return (
    <section className='bg-zinc-100 py-15'>
      <div className='flex flex-wrap gap-y-12 max-w-6xl mx-auto px-10'>
        <div className='flex-1 basis-60'>
          <a href="#" className='text-3xl font-bold '>Gr<span className='text-orange-500 uppercase'>O</span>cify</a>
          <p className='text-zinc-600 mt-6 max-w-60'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos ipsam mollitia</p>
          <p className='text-zinc-600 mt-8'> 2025 &copy; All Rights Reserved errorIT. </p>
        </div>
        <ul className='flex-1'>
          <li>
            <h4 className='text-zinc-800 text-2xl font-semibold'>Company</h4>
          </li>
          <li className='mt-3'>
            <a href="#" className='text-zinc-800 hover:text-orange-600'>About</a>
          </li>
          <li className='mt-3'> 
            <a href="#" className='text-zinc-800 hover:text-orange-600'>FAQ's</a>
          </li>
        </ul>
        <ul className='flex-1'>
          <li>
            <h4 className='text-zinc-800 text-2xl font-semibold'>Support</h4>
          </li>
          <li className='mt-3'>
            <a href="#" className='text-zinc-800 hover:text-orange-600'>Support center</a>
          </li>
          <li className='mt-3'> 
            <a href="#" className='text-zinc-800 hover:text-orange-600'>Feedback</a>
          </li>
          <li className='mt-3'> 
            <a href="#" className='text-zinc-800 hover:text-orange-600'>Contact Us</a>
          </li>
        </ul>
        <div className='flex-1'>
          <h5 className='text-zinc-800 text-2xl font-semibold'>Stay Connected</h5>
          <p className='text-zinc-600 mt-6 max-w-80'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. At, culpa! Provident, libero!</p>
           <div className='p-1 bg-white rounded-lg mt-6 flex'>
            <input type="email" name="email" id="email" autoCapitalize='off' placeholder='Email Address' className='h-[6vh] pl-4 flex-1 focus:outline-none' />
            <button className='bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer'><FaArrowRight /></button>

           </div>
        
        </div>



      </div>

    </section>
  )
}

export default Footer;