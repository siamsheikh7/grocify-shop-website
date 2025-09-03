import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/navigation';
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import customer_1 from '../../../assets/customer2.jpg';
import customer_2 from '../../../assets/customer2.jpg';
import customer_3 from '../../../assets/customer3.jpg';
import customer_4 from '../../../assets/customer4.jpg';
import customer_5 from '../../../assets/customer5.jpg';




const Testimonials = () => {
  



  return (
    <section>
        <div  className='max-w-6xl mx-auto px-10 mb-10'>       
                 <div className='w-fit mx-auto'>
                    <h2 className='md:text-5xl text-[2.5rem] font-bold '><span className='text-orange-500'>Customers</span> Saying</h2>
                    <div className='w-28 h-1 bg-orange-300 md:mt-6 mt-4 ml-auto'></div>
                </div>                
            <div className='flex justify-end py-5 gap-x-2 '>
              <button className='text-2xl custom-prev text-zinc-800 rounded-lg w-11 h-11 flex justify-center font-semibold items-center bg-zinc-100 cursor-pointer hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white'>
                <MdKeyboardArrowLeft />
              </button>
              <button className='text-2xl custom-next text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 cursor-pointer hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white'>
                <MdKeyboardArrowRight />                
              </button>
            </div>
            <Swiper navigation={{
                nextEI: "custom-next",
                prevEI: "custom-prev"
            }} modules={[Navigation]} className="mySwiper">
              {
                reviews.map(item=>{
                  return(
              <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>
              <div className='flex gap-5 items-center'> 
                <div className='w-16 h-16 rounded-full outline-2 outline-orange-500 outline-offset-4'>
                    <img src={item.image} alt="" />
                </div>
                <div>
                  <h1 className='text-xl font-semibold'>{item.name}</h1>
                  <p className='text-zinc-600'>{item.profession}</p>
                  <span>{item.rating}</span>
                </div>
              </div>

              <div className='mt-10'>
                <p className='text-zinc-600'>{item.description}</p>
              </div>
            </SwiperSlide>

                  )
                })
              }
                 
            </Swiper>          
        </div>
    </section>
  )
}

export default Testimonials;


const reviews = [
  {
    id:1,
    name: 'Siam Ahmed',
    image: customer_2,
    profession: 'Font-end Developer',
    rating: 3,
    description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis nam blanditiis deserunt ratione nostrum qui vero.',
  },
   {
    id: 2,
    name: 'Misty Khatun',
    image: customer_1,
    profession: 'Nothig',
    rating: 1,
    description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis nam blanditiis deserunt ratione nostrum qui vero.',
  },
   {
    id: 3,
    name: 'Saimon Ahmed',
    image: customer_3,
    profession: 'Seller',
    rating: 5,
    description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis nam blanditiis deserunt ratione nostrum qui vero.',
  },
   {
    id:1,
    name: 'Samiul Islam',
    image: customer_4,
    profession: 'Buyer',
    rating: 4,
    description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis nam blanditiis deserunt ratione nostrum qui vero.',
  },
   {
    id:5,
    name: 'Akash',
    image: customer_5,
    profession: 'Buyer',
    rating: 5,
    description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis nam blanditiis deserunt ratione nostrum qui vero.',
  }
]