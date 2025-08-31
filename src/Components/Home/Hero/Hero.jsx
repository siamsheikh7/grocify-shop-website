import React from 'react';
import Hero_img from '../../../assets/grocery.png';
import Button from '../../Button/Button';
const Hero = () => {
  return (
    <div>
        <section className='max-w-6xl min-h-screen mx-auto px-10 md:flex-row flex-col flex items-center md:pt-25 pt-40' >
            <div className='Hero-content flex-1'>
                <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full'>Export Best Quality...</span>
                <h1 className='md:text-6xl/18 text-4xl/12 mt-4 font-bold '>Tasty  Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span><br/> In Your City</h1>
                <p className='text-zinc-600 md:text-lg text-md max-w-lg mt-5 mb-10'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem eos dolores magnam harum corporis animi aspernatur!</p>
                <Button content='Shop Now' />
            </div>
            <div className="hero-img flex-1">
                <img src={Hero_img} alt="" />
            </div>           
        </section>        
    </div>
  )
}
export default Hero;