import React, { useState, useMemo } from 'react';
import '../styles/NewArrivals.css';

const initialProducts = [
  {
    id: 'p1',
    category: "Women's Fashion",
    imageUrl: '../public/NewArrivals/Images.png',
    alt: 'Shiny Dress',
    name: 'Shiny Dress',
    brand: 'Al Karam',
    rating: 5,
    reviews: '(4.1k) Customer Reviews',
    price: '$95.50',
    status: 'Almost Sold Out',
  },
  {
    id: 'p2',
    category: "Women's Fashion",
    imageUrl: '../public/NewArrivals/Images1.png',
    alt: 'Long Dress',
    name: 'Long Dress',
    brand: 'Al Karam',
    rating: 5,
    reviews: '(4.1k) Customer Reviews',
    price: '$95.50',
    status: 'Almost Sold Out',
  },
  {
    id: 'p3',
    category: "Women's Fashion",
    imageUrl: '../public/NewArrivals/Images2.png',
    alt: 'Full Sweater',
    name: 'Full Sweater',
    brand: 'Al Karam',
    rating: 5,
    reviews: '(4.1k) Customer Reviews',
    price: '$95.50',
    status: 'Almost Sold Out',
  },
  {
    id: 'p4',
    category: "Women's Fashion",
    imageUrl: '../public/NewArrivals/Images3.png',
    alt: 'White Dress',
    name: 'White Dress',
    brand: 'Al Karam',
    rating: 4,
    reviews: '(4.1k) Customer Reviews',
    price: '$95.50',
    status: 'Almost Sold Out',
  },
  {
    id: 'p5',
    category: "Women's Fashion",
    imageUrl: '../public/NewArrivals/Images4.png',
    alt: 'Colorful Dress',
    name: 'Colorful Dress',
    brand: 'Al Karam',
    rating: 5,
    reviews: '(4.1k) Customer Reviews',
    price: '$95.50',
    status: 'Almost Sold Out',
  },
  {
    id: 'p6',
    category: "Women's Fashion",
    imageUrl: '../public/NewArrivals/Images5.png',
    alt: 'White Shirt',
    name: 'White Shirt',
    brand: 'Al Karam',
    rating: 5,
    reviews: '(4.1k) Customer Reviews',
    price: '$95.50',
    status: 'Almost Sold Out',
  },

   {
    id: 'p7',
    category: "Men's Fashion",
    imageUrl: '../public/NewArrivals/CoolMenShirt.webp',
    alt: 'Men Shirt',
    name: 'Cool Men Shirt',
    brand: 'Brand X',
    rating: 4,
    reviews: '(2.5k) Customer Reviews',
    price: '$75.00',
    status: null,
  },
];

const filterCategories = [
  "Men's Fashion",
  "Women's Fashion",
  "Women Accessories",
  "Men Accessories",
  "Discount Deals",
];

const StarRating = ({ rating }) => {
  const totalStars = 5;
  return (
    <div className="star-rating">
      {[...Array(totalStars)].map((_, index) => {
        return (
          <span key={index} className={index < rating ? 'star-filled' : 'star-empty'}>
            ★ 
          </span>
        );
      })}
    </div>
  );
};

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.imageUrl} alt={product.alt} className="product-image" />
      </div>
      <div className="product-info">
        <div className="product-name-rating">
            <h3 className="product-name">{product.name}</h3>
            <StarRating rating={product.rating} />
        </div>
        <p className="product-brand">{product.brand}</p>
        <p className="product-reviews">{product.reviews}</p>
        <div className="product-price-status">
            <p className="product-price">{product.price}</p>
            {product.status && <span className="product-status">{product.status}</span>}
        </div>
      </div>
    </div>
  );
};

function NewArrivals() {
  const [activeFilter, setActiveFilter] = useState("Women's Fashion");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "Discount Deals") { 
        return initialProducts.filter(p => p.status); 
    }
    return initialProducts.filter(product => product.category === activeFilter);
  }, [activeFilter]);


  return (
    <section className="new-arrivals-section">
      <div className="new-arrivals-container">

        <div className="section-header">
          <h2 className="section-title">New Arrivals</h2>
          <p className="section-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis
            ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin
          </p>
        </div>

        <div className="filter-buttons-container">
          {filterCategories.map((category) => (
            <button
              key={category}
              className={`filter-button ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredProducts.length > 0 ? (
            <div className="product-grid">
            {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        ) : (
            <p className="no-products-message">No products found for "{activeFilter}".</p>
        )}

      </div>
    </section>
  );
}

export default NewArrivals;
