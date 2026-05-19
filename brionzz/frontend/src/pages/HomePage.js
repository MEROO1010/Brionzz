import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import FlashSale from '../components/home/FlashSale';
import BestInStore from '../components/home/BestInStore';
import FeaturedProduct from '../components/home/FeaturedProduct';
import WatchGallery from '../components/home/WatchGallery';
import Testimonial from '../components/home/Testimonial';
import ProductCategories from '../components/home/ProductCategories';
import RecentBlog from '../components/home/RecentBlog';

const HomePage = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <HeroSection />
      <FlashSale />
      <BestInStore />
      <FeaturedProduct />
      <WatchGallery />
      <Testimonial />
      <ProductCategories />
      <RecentBlog />
    </main>
  );
};

export default HomePage;
