import React from 'react';

const Button = (props) => {
  return (

        <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-6 py-2 rounded-lg md:text-lg text-md cursor-pointer transition-all duration-300 hover:scale-105 hover:to-orange-600'>{props.content}</button>

   
  )
}

export default Button;