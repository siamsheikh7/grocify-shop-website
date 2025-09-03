import React from 'react';
import { TbCircleNumber1Filled } from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { TbCircleNumber2Filled } from "react-icons/tb";
import { TbCircleNumber3Filled } from "react-icons/tb";
import { TbCircleNumber4Filled } from "react-icons/tb";
import { SlBadge } from "react-icons/sl";
import { FiTruck } from "react-icons/fi";
const Process = () => {
    const renderSteps = steps.map(item=>{
        return(
            <div className={`flex-1 ${item.id % 2 === 0 ? 'md:-mt-100' : ''}`}>
                <span className='flex w-16 h-16 text-6xl bg-zinc-700 outline-[3px] outline-offset-7 mx-auto outline-zinc-800 text-white rounded-full justify-center items-center outline-dashed'>{item.number}</span>
                <div>
                    <div className='flex items-center gap-x-5 mt-10'>
                        <span className='flex justify-center items-center bg-gradient-to-b from-orange-400 to-orange-500 w-14 h-14  rounded-full text-2xl text-white'>{item.icon}</span>
                    
                    <div className='flex-1'>
                        <h4 className='text-zinc-800 text-2xl font-semibold'>{item.title}</h4>
                        <p className='text-zinc-600 mt-2'>{item.description}</p>
                    </div>
                </div>
                </div>
            </div>
        )
    })
  return (
    <section>
        <div className='max-w-6xl mx-auto px-10'>
            <div className='py-20'>
                <div className='w-fit mr-auto'>
                    <h2 className='text-zinc-800 md:text-5xl text-[2.5rem] font-bold '><span className='text-orange-500'>Our</span> Process</h2>
                    <div className='w-28 h-1 bg-orange-300 md:mt-6 mt-4 ml-auto'></div>
                </div>

                <div className='flex flex-wrap gap-y-17 justify-center items-center  md:mt-20 mt-10 md:pt-45'>
                    {renderSteps}
                </div>
            </div>
        </div>
    </section>
  )
}
export default Process;

const steps = [
    {
        id: 1,
        number: <TbCircleNumber1Filled />,
        title: 'Sourcing',
        description: 'It is a long established fact that a render',
        icon: <PiPlant />
    },
     {
        id: 2,
        number: <TbCircleNumber2Filled />,
        title: 'Manufacturing',
        description: 'It is a long established fact that a render',
        icon: <PiFactory />
    },
     {
        id: 3,
        number: <TbCircleNumber3Filled />,
        title: 'Quality Control',
        description: 'It is a long established fact that a render',
        icon: <SlBadge />
    },
     {
        id: 4,
        number: <TbCircleNumber4Filled />,
        title: 'Logistics',
        description: 'It is a long established fact that a render',
        icon: <FiTruck />
    },
]