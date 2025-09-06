// App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// ✅ Component Imports
import Navbar from "./Components/NavBar";
import Shoppage from "./Components/Shoppage";
import ProductListing from "./Components/ProductListing";
import FashionDeals from "./Components/FashionDeals";
import NewArrivals from "./Components/NewArrivals";
import PeakyBlindersCollection from "./components/PeakyBlindersCollection";
import InstagramFeed from "./components/InstagramFeed";
import TestimonialsSection from "./Components/TestimonialsSection";
import NewsletterSection from "./Components/NewsletterSection";
import ProductDetails from "./Components/Productdetails";

// ✅ Home Page wrapper (contains all homepage sections)
function Home() {
  return (
    <>
      <Navbar />
      <Shoppage />
      <FashionDeals />
      <PeakyBlindersCollection />
      <NewArrivals />
      <InstagramFeed />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ Homepage */}
        <Route path="/" element={<Home />} />

        {/* ✅ Shop Page */}
        <Route
          path="/products"
          element={
            <>
              <ProductListing />
              <PeakyBlindersCollection />
              <InstagramFeed />
              <NewsletterSection />
            </>
          }
        />

        {/* ✅ Product Details Page */}
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}




export default App;
