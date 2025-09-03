import React, { useState } from 'react';
import productList from '../../../assets/allJs/ProductList.js';
import Cards from '../../Button/Cards/Cards.jsx';
import Button from '../../Button/Button.jsx';

const Products = () => {
    const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Seafood'];
    const [activeTab, setActiveTab] = useState('All');
    let filteredItems = activeTab === 'All'
    ? productList : productList.filter(item=>item.category === activeTab);
    const renderCards = filteredItems.slice(0, 8).map(product=>{
        return(
            <div>
                <Cards image={product.image} name={product.title} price={product.price} />
            </div>
        )
    })
  return (
    <section>
        <div className='max-w-6xl mx-auto px-10'>
            <div className='py-20'>
                 <div className='w-fit mx-auto'>
                    <h2 className='text-zinc-800 md:text-5xl text-[2.5rem] font-bold '><span className='text-orange-500'>Our</span> Products</h2>
                    <div className='w-28 h-1 bg-orange-300 md:mt-6 mt-4 ml-auto'></div>
                </div>
                <div className='flex flex-wrap gap-3 justify-center mt-10'>
                    {categories.map(category=>{
                        return(
                            <button className={`px-5 py-2 text-lg cursor-pointer rounded-lg ${activeTab === category ? 'bg-gradient-to-b from-orange-400 to-orange-500 text-white' : 'bg-zinc-100'}`} key={category} onClick={()=>setActiveTab(category)}>
                                {category}
                            </button>
                        )
                    })}
                </div>                
                <div>
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
                    {renderCards}
                    </div>                    
                </div>
                <div className='mt-15 mx-auto w-fit'>
                    <Button content="View More" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Products;