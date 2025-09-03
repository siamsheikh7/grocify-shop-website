import React from 'react';
import Category_img_1 from '../../../assets/fruits-and-veggies.png';
import Category_img_2 from '../../../assets/meat-and-seafood.png';
import Category_img_3 from '../../../assets/dairy-and-eggs.png';
import Button from '../../Button/Button';

const Category = () => {    
    const renderCards = category.map(card=>{
        return(
            <div className='flex-1 basis-[300px]' key={card.id}>
                <div className='w-full min-h-[30vh] relative -mb-10'>
                    <img src={card.image} alt="" className='absolute bottom-0' />
                </div>
                <div className='bg-zinc-100 pt-17 p-8 rounded-xl'>
                    <h3 className='text-zinc-800 text-3xl font-semibold'>{card.title}</h3>
                    <p className='text-zinc-600 mt-3 mb-9'>{card.description}</p>
                    <a href="/fruits" className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-6 py-2 rounded-lg md:text-lg text-md cursor-pointer transition-all duration-300 hover:scale-105 hover:to-orange-600'>See All</a>
                </div>
            </div>
        )
    });

  return (
    <div>
        <section>
            <div className='py-20'>
                <div className='w-fit mx-auto'>
                    <h2 className='md:text-5xl text-[2.5rem] font-bold '><span className='text-orange-500'>Shop</span> by Category</h2>
                    <div className='w-34 h-1 bg-orange-300 md:mt-6 mt-4 ml-auto'></div>
                </div>
                <div className='flex flex-wrap gap-10 max-w-6xl mx-auto px-10 md:mt-15'>
                    {renderCards}
                </div>
            </div>
        </section>
        
    </div>
  )
}

export default Category;


const category = [
    {
        id: 1,
        title: 'Fruits & veggige',
        description: 'Mango, the “king of fruits,” is sweet, juicy, and aromatic, with golden flesh rich in vitamins, fiber, and offering refreshing taste and numerous health benefits. lorem taste and numerous',
        image: Category_img_1
    },
    {
        id: 2,
        title: 'Meat & seafoods',
        description: 'Seafood includes fish, shellfish, and other edible marine life, valued for omega-3 fatty acids, vitamins, and minerals. It promotes heart health and fea lorem taste and numerous',
        image: Category_img_2
    },
    {
        id: 3,
        title: 'Dairy & Eggs',
        description: 'Eggs are nutrient-rich, versatile foods with protein, vitamins, and minerals. Their smooth shells protect yolk and whites, used worldwide in cooking. lorem taste and numerous',
        image: Category_img_3
    }
]