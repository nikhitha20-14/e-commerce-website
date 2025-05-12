import React from 'react';
import '../styles/ShopPage.css';

function ShopPage() {
  const navigateToShop = (event) => {
    event.preventDefault();
    alert('Navigating to Shop page...');
    console.log('User clicked Shop: Redirecting to /shop');
  };

  const handleShopNowClick = () => {
    alert('Shop Now button clicked! Navigating to main collection...');
    console.log('User clicked Shop Now');
  };

  return (
    <div style={{
      fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
      backgroundColor: '#fff',
      color: '#333',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: '20px',
      paddingBottom: '50px',
      position: 'relative',
    }}>

      <div style={{
        width: '100%',
        maxWidth: '1200px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        backgroundColor: '#fff',
      }}>
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '25px 40px',
          borderBottom: '1px solid #f0f0f0'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '600', letterSpacing: '0.5px', color: '#222' }}>
            FASCO
          </div>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            <a href="#home" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: '500' }}>Home</a>
            <a href="#deals" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: '500' }}>Deals</a>
            <a href="#new-arrivals" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: '500' }}>New Arrivals</a>
            <a href="#packages" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: '500' }}>Packages</a>
          
            <a href="#signin" style={{ textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: '500' }}>Sign in</a>
            <button style={{
              backgroundColor: '#000',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Sign Up
            </button>
          </nav>
        </header>

        <main style={{ padding: '30px 0px' }}>
          <div style={{ display: 'flex', gap: '0px', alignItems: 'stretch' }}>
            <div style={{
              flex: 1,
              backgroundColor: '#f6f6f6',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '20px',
              minHeight: '600px',
            }}>
              <img
                src="/Shop/model-boy-sitting.png"
                alt="Model in casual wear sitting on a box"
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} // Added styles for better image fitting
              />
            </div>
            <div style={{
              flex: 1.5,
              backgroundColor: '#fff',
              padding: '40px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
                <img src="/Shop/sale-top-models.png" alt="Model headshot 1" />
              </div>
              <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{
                  fontSize: 'clamp(40px, 6vw, 56px)',
                  fontWeight: '700',
                  color: '#333',
                  letterSpacing: '0.5px',
                  lineHeight: 1.1
                }}>ULTIMATE</div>
                <div style={{
                  fontSize: 'clamp(80px, 14vw, 120px)',
                  fontWeight: '700',
                  letterSpacing: '0.03em',
                  lineHeight: 1,
                  color: 'transparent',
                  WebkitTextStroke: '2px #bbb',
                  margin: '10px 0',
                }}>
                  SALE
                </div>
                <div style={{
                  fontSize: '16px',
                  color: '#555',
                  margin: '15px 0 25px',
                  fontWeight: '500',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>NEW COLLECTION</div>
                <button
                  onClick={handleShopNowClick}
                  style={{
                    backgroundColor: '#000',
                    color: 'white',
                    padding: '14px 40px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    textTransform: 'uppercase',
                    fontWeight: '600',
                    alignSelf: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                  SHOP NOW
                </button>
                <div className="image-wrapper" style={{ marginTop: '30px' }}>
                  <img
                    src="/Shop/sale-bottom-models.png"
                    alt="Models showcasing new collection"
                    className="showcase-image" 
                    style={{ width: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>

            <div style={{
              flex: 1,
              backgroundColor: '#f6f6f6',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '20px',
              minHeight: '600px',
            }}>
              <img
                src="/Shop/model-boy-standing.png"
                alt="Model in turtleneck sitting on a stool"
                style={{ maxWidth: '80%', maxHeight: '550px', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: '60px 40px',
            borderTop: '1px solid #f0f0f0',
            marginTop: '0px',
            flexWrap: 'wrap', 
            gap: '20px' 
          }}>

            <div className="brand-logos-showcase">
              <span className="logo-text chanel">CHANEL</span>
              <span className="logo-text louis-vuitton">LOUIS VUITTON</span>
              <span className="logo-text prada">PRADA</span>
              <span className="logo-text calvin-klein">Calvin Klein</span>
              <span className="logo-text denim">DENIM</span>
            </div>
          </div>
        </main>
      </div>

      <div style={{
        position: 'fixed',
        right: '30px',
        bottom: '30px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        zIndex: 1000
      }}>
        <button title="View Cart" style={{
          backgroundColor: 'black',
          color: 'white',
          width: '50px',
          height: '50px',
          borderRadius: '8px',
          border: 'none',
          fontSize: '24px',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
        }}>
          🛒
        </button>
        <button
          title="Scroll to Top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            backgroundColor: 'white',
            color: 'black',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: '1px solid #ccc',
            fontSize: '24px',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
          }}>
          ↑
        </button>
      </div>
    </div>
  );
}

export default ShopPage;