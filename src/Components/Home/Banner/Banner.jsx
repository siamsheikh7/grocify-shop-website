import React from 'react';
import Button from '../../Button/Button';
import Banner_img from '../../../assets/fresh-fruits.png';

const Banner = () => {
  return (
   <section className='bg-zinc-100 bg-no-repeat bg-right bg-contain' style={{backgroundImage: `url(${Banner_img})`}}>
    <div className='md:bg-transparent bg-zinc-100 flex  max-w-6xl mx-auto px-10 py-10'>
        <span className=' md:text-9xl text-7xl text-orange-500 font-semibold transform md:-rotate-90 h-fit md:self-center'>20%</span>
        <div className='max-w-2xl'>
            <h1 className='text-zinc-800 md:text-6xl text-4xl font-semibold'>First Oder Discount!</h1>
            <p className='text-zinc-600 my-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus rerum sit aperiam obcaecati eaque non quasi, temporibus inventore?</p>
            <Button content='Get a discount' />
        </div>
    </div>
   </section>
  )
}

export default Banner;