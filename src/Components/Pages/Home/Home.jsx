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
import Navbar from '../../Navbar/Navbar';


const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Category/>
      <Values/>
      <Products/>
      <Banner/>
      <Process/>     
      <Footer/>       
    </div>
  )
}

export default Home;