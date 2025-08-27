import React, { useState } from "react";
import HeroSlider from "./HeroSlider";
import SearchBar from "../search/SearchBar";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaFire, FaArrowRight } from "react-icons/fa";

const Hero = () => {
  const [currentSlide] = useState(0);

  return (
    <div className='hero'>
      <HeroSlider setCurrentSlide={currentSlide} />
      <div className='hero-content'>
        <h1>
          Welcome to <span className='hero-brand'>SuperKart</span>
        </h1>
        <p className='hero-subtitle'>
          Discover amazing products at unbeatable prices. Your one-stop shop for everything you need!
        </p>
        
        <SearchBar />
        
        <div className='hero-buttons'>
          <Link to='/products' className='hero-shop-button'>
            <FaShoppingBag className='me-2' />
            Shop Now
            <FaArrowRight className='ms-2' />
          </Link>
          <Link to='/todays-deals' className='btn btn-warning btn-lg hero-btn'>
            <FaFire className='me-2' />
            Today's Deals
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
