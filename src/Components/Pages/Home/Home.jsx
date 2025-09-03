import React from 'react';
import Hero from '../../Home/Hero/Hero';
import Category from '../../Home/Category/Category';
import Values from '../../Home/Values/Values';
import Products from '../../Home/Products/Products';
import Banner from '../../Home/Banner/Banner';
import Process from '../../Home/Process/Process';
import Testimonials from '../../Home/Testimonials/Testimonials';
import Footer from '../../Footer/Footer';
import About from '../About/About';


const Home = () => {
  return (
    <div>
      <Hero/>
      <Category/>
      <Values/>
      <Products/>
      <Banner/>
      <Process/>
      <Testimonials/>
      <Footer/>
      <About/>
        
        
    </div>
  )
}

export default Home;