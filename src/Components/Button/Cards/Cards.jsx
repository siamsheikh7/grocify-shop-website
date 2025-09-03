import React from 'react';
import { FaHeart, FaPlus } from 'react-icons/fa';
import Button from '../../Button/Button';

const Cards = ({image, name, price}) => {
  return (
    <div className='bg-zinc-100 p-5 rounded-xl'>
        <div className='flex justify-between'>
            <span className='text-zinc-300 text-2xl cursor-pointer'><FaHeart/> </span>
            <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white text-lg px-2 py-1 rounded-lg cursor-pointer'><FaPlus/></button>
        </div>
        <div className='w-full h-50'>
            <img src={image} alt="" />
        </div>
        <div className='text-center'>
            <h2 className='text-2xl font-semibold mt-4'>{name}</h2>
            <p className='text-xl mt-4 mb-3'>${price.toFixed(2)}</p>
            <Button content='Shop Now'/>
        </div>

    </div>
  )
}

export default Cards;