import React from 'react';
import HeroBanner from './HeroBanner';
import DealsOfTheMonthCard from './DealsoftheMonthCard';
import BrandLogos from './BrandLogos';
import Header from './Header';
import ShopPage from '.src/ShopPage';

function Homepage() {
  return (
    <>
      <Header/>
      <HeroBanner />
      <BrandLogos />
      <DealsOfTheMonthCard />
      <ShopPage />
    </>
  );
}

export default Homepage;

