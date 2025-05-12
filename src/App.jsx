import React from 'react';
import './App.css';

import ShopPage from './Components/ShopPage';
import DealsoftheMonthCard from './Components/DealsoftheMonthCard';
import NewArrivals from './Components/NewArrivals';
import PeakyBlindersCollection from './Components/PeakyBlindersCollection';
import InstagramFeed from './Components/InstagramFeed';
import TestimonialsSection from './Components/TestimonialsSection';
import NewsletterSection from './Components/NewsletterSection';

function App() {
  return (
    <>
      <ShopPage />
      <DealsoftheMonthCard />
      <NewArrivals />
      <PeakyBlindersCollection />
      <InstagramFeed />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}

export default App;
