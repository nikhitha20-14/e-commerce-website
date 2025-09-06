import React from 'react';
import '../styles/ProductListingPage.css';
import { FiSearch, FiUser, FiHeart, FiShoppingBag } from 'react-icons/fi';

const Products = [
  { 
    id: 1, 
    name: 'Rounded Red Hat', 
    price: 9.00, 
    imageUrl: '/Products/Product1.jpg',
    colors: ['#000000', '#D9534F'] 
  },
  { 
    id: 2, 
    name: 'Loose Midi Skirt', 
    price: 12.00, 
    imageUrl: '/Products/Product2.jpg', 
    colors: ['#F08080', '#A9A9A9'] 
  },
  { 
    id: 3, 
    name: 'Long Jeans Coat', 
    price: 18.00, 
    imageUrl: '/Products/Product3.jpg', 
    colors: ['#000000', '#FFD700'] 
  },
  { 
    id: 4, 
    name: 'Rosy Printed Hat', 
    price: 15.00, 
    imageUrl: '/Products/Product4.jpg', 
    colors: ['#000000', '#A52A2A'] 
  },
  { 
    id: 5, 
    name: 'Loose Mini Top', 
    price: 22.00, 
    imageUrl: '/Products/Product5.png', 
    colors: ['#D3D3D3', '#000000'] 
  },
  { 
    id: 6, 
    name: 'Oversized Jacket', 
    price: 17.00, 
    imageUrl: '/Products/Product6.jpg', 
    colors: ['#FF0000', '#FFFFFF'] 
  },
  { 
    id: 7, 
    name: 'Checked Sunglasses', 
    price: 14.00, 
    imageUrl:'/Products/Product7.jpg', 
    colors: ['#000000', '#FFFFFF'] 
  },
  { 
    id: 8, 
    name: 'Beige Lace Jacket', 
    price: 20.00, 
    imageUrl: '/Products/Product8.jpg', 
    colors: ['#F5F5DC', '#000000'] 
  },
  { 
    id: 9, 
    name: 'Denim Black Dress', 
    price: 25.00, 
    imageUrl: '/Products/Product9.png', 
    colors: ['#000000', '#FFFFFF'] 
  }
];

const ProductListingPage = () => {
  return (
    <div className="product-listing-page">
      {/* Header Section */}
      <header className="page-header">
        <div className="logo-container">
          <a href="/" className="logo-text">FASCO</a>
        </div>
        <nav className="main-navigation">
          <a href="#">Home</a>
          <a href="#" className="nav-active">Shop</a>
          <a href="#">Products</a>
          <a href="#">Pages</a>
        </nav>
        <div className="header-actions">
          <FiSearch />
          <FiUser />
          <FiHeart />
          <FiShoppingBag />
        </div>
      </header>
    
      
      {/* Main Content */}
      <main className="main-content-area">
        <div className="page-title-container">
            <p className="breadcrumbs">Home / Fashion</p>
            <h1>Fashion</h1>
        </div>
        
        <div className="page-layout">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <h3>Filters</h3>
            
            <div className="filter-section">
              <h4>Size</h4>
              <div className="size-selector">
                <span>S</span>
                <span>M</span>
                <span>L</span>
              </div>
            </div>

            <div className="filter-section">
              <h4>Colors</h4>
              <div className="color-palette">
                {['#FF5733', '#33FF57', '#3357FF', '#FF33A1', '#A133FF', '#33FFA1', '#F1C40F', '#9B59B6', '#3498DB', '#1ABC9C', '#E74C3C', '#000000'].map(c => <div key={c} className="color-option" style={{backgroundColor: c}}></div>)}
              </div>
            </div>
            
            <div className="filter-section">
              <h4>Prices</h4>
              <ul className="filter-list">
                <li>$0-$50</li>
                <li>$50-$100</li>
                <li>$100-$150</li>
                <li>$150-$200</li>
              </ul>
            </div>
            
            <div className="filter-section">
              <h4>Brands</h4>
              <ul className="filter-list checkbox-list">
                <li><input type="checkbox" id="mango"/> <label htmlFor="mango">MANGO</label></li>
                <li><input type="checkbox" id="vagabond"/> <label htmlFor="vagabond">Vagabond</label></li>
                <li><input type="checkbox" id="abby"/> <label htmlFor="abby">Abby</label></li>
              </ul>
            </div>

             <div className="filter-section">
              <h4>Collections</h4>
               <ul className="filter-list">
                <li>All products</li>
                <li>Best sellers</li>
               </ul>
            </div>
            
          </aside>
          
          {/* Product Grid */}
          <section className="product-grid-area">
            <div className="grid-controls">
              <select name="sorting">
                <option value="bestselling">Bestselling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            
            <div className="product-grid">
              {/* FIX 2: Changed productData.map to Products.map */}
              {Products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                     <img src={product.imageUrl} alt={product.name} />
                  </div>
                  <h4 className="product-name">{product.name}</h4>
                  {/* This line will now work correctly */}
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <div className="product-card-colors">
                    {product.colors.map(color => <span key={color} className="color-swatch" style={{backgroundColor: color}}></span>)}
                  </div>
                </div>
              ))}
            </div>
            
            <nav className="pagination-nav">
              <a href="#" className="page-link active">1</a>
              <a href="#" className="page-link">2</a>
              <a href="#" className="page-link">3</a>
              <a href="#" className="page-link">&rsaquo;</a>
            </nav>
          </section>
        </div>
      </main>
    </div>
  );
}

export default ProductListingPage;