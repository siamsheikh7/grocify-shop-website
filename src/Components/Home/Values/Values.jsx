import React from 'react';
import { FaHeart, FaLeaf, FaSeedling } from "react-icons/fa";
import { FaFileShield } from 'react-icons/fa6';
import Values_img from '../../../assets/basket-full-vegetables.png';
const Values = () => {
    const LeftValue = value.slice(0,2).map(item=>{
        return(
            <div className='flex md:flex-row-reverse items-center gap-7' key={item.id}>
                <div className=''>
                    <span className='flex justify-center items-center text-2xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-12 h-12 rounded-full'>{item.icons}</span>
                </div>
                <div className='md:text-right'>
                    <h3 className='text-zinc-800 text-2xl font-semibold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.description}</p>
                </div>
            </div>
        )
    });
    const RightValue = value.slice(2).map(item=>{
        return(
            <div className='flex items-center gap-7' key={item.id}>
                <div className=''>
                    <span className='flex justify-center items-center text-2xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-12 h-12 rounded-full'>{item.icons}</span>
                </div>
                <div className=''>
                    <h3 className='text-zinc-800 text-2xl font-semibold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.description}</p>
                </div>
            </div>
        )
    });
  return (
    <section>
        <div className='max-w-6xl min-h-screen mx-auto px-10'>
            <div className="py-10">
                <div className='w-fit mx-auto'>
                    <h2 className='md:text-5xl text-[2.5rem] font-bold '><span className='text-orange-500'>Our</span> Value</h2>
                    <div className='w-28 h-1 bg-orange-300 md:mt-6 mt-4 ml-auto'></div>
                </div>
            <div className='flex md:flex-row flex-col gap-12 md:gap-8 mt-15'>
                <div className='md:min-h-100 gap-12 flex flex-col justify-between '>
                    {LeftValue}
                </div>
                <div className='md:flex w-1/2 hidden'>
                    <img src={Values_img} alt="" />
                </div>
                <div className='md:min-h-100 gap-12 flex flex-col justify-between'>
                    {RightValue}
                </div>
            </div>
            </div>
        </div>
    </section>
  )
}
export default Values;
const value =[
    {
        id: 1,
        title: "Trust",
        description: 'Seafood includes fish, shellfish, and other edible marine life, valued',
        icons: <FaHeart />
    },
    {
        id: 2,
        title: "Always Fresh",
        description: 'Seafood includes fish, shellfish, and other edible marine life, valued',
        icons: <FaLeaf />
    },
    {
        id: 3,
        title: "Food Safety",
        description: 'Seafood includes fish, shellfish, and other edible marine life, valued',
        icons: <FaFileShield />
    },
    {
        id: 4,
        title: "100% Orgranic",
        description: 'Seafood includes fish, shellfish, and other edible marine life, valued',
        icons: <FaSeedling />
    }
]