import React from 'react';
import about_img_1 from '../../assets/about_1.jpg';
import about_img_2 from '../../assets/about_2.jpg';
import Button from '../Button/Button';

const AboutPageInformation = () => {
  return (
    <section className=''>
        <div className=''>
            <div className='max-w-6xl mx-auto px-10 mt-10'>
                <div className='flex flex-wrap'>
                    <div className='flex flex-1'>
                        <div className='flex-1 p-2'>
                            <img src={about_img_1} alt="" />
                        </div>
                        <div className='flex-1 p-2'>
                            <img src={about_img_2} alt="" />
                        </div>

                    </div>
            <div className='flex-1'>
                <div>
                    <div className='w-fit pl-10'>
                    <p className='text-zinc-600'>About Us</p>
                    <h2 className='md:text-5xl text-[1.5rem] font-bold '><span className='text-orange-500'>Our</span> History</h2>
                    <div className='w-34 h-1 bg-orange-300 md:mt-6 mt-4 ml-auto'></div>
                   </div>
                   <div className='w-fit pl-10 mt-10'>
                    <p className='text-zinc-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis libero veritatis quisquam consectetur labore fuga eum temporibus! Provident, magni Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vel accusamus veritatis odio ducimus provident?</p>
                    <p className='text-zinc-600 mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim et tenetur sed perspiciatis ratione.</p>
                   </div>
                   <div className='w-fit pl-10 mt-10'>
                     <Button content='Contact Us' />
                   </div>
                </div>
            </div>                    
                </div>
            </div>
        </div>
    </section>
  )
}

export default AboutPageInformation;