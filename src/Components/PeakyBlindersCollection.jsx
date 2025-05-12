import React from 'react';
import '../styles/PeakyBlindersCollection.css';

const HighQualityIcon = () => <span style={{ fontSize: '28px', marginRight: '12px', display: 'inline-block', verticalAlign: 'middle', color: '#555' }}></span>; // Approximates hand
const WarrantyIcon = () => <span style={{ fontSize: '28px', marginRight: '12px', display: 'inline-block', verticalAlign: 'middle', color: '#555' }}>️</span>; // Approximates badge/ribbon
const FreeShippingIcon = () => <span style={{ fontSize: '28px', marginRight: '12px', display: 'inline-block', verticalAlign: 'middle', color: '#555' }}></span>; // Package/box
const SupportIcon = () => <span style={{ fontSize: '28px', marginRight: '12px', display: 'inline-block', verticalAlign: 'middle', color: '#555' }}>⚙️</span>; // Approximates gear/support

const PeakyBlindersCollection = () => {
  const styles = {
    pageContainer: {
      fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
      backgroundColor: '#ffffff',
      color: '#333',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
      overflowX: 'hidden',
    },
    heroSection: {
      display: 'flex',
      minHeight: '680px',
      position: 'relative',
    },
    modelDisplaySide: {
      flex: '0 0 58%', 
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#ffffff',
      padding: '20px',
      boxSizing: 'border-box',
    },
    plusVertical: {
      position: 'absolute',
      width: '90px',
      height: '480px',
      backgroundColor: '#383838',
      left: '22%',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 1,
      boxShadow: '4px 4px 12px rgba(0,0,0,0.15)',
    },
    plusHorizontal: {
      position: 'absolute',
      width: '380px',
      height: '70px',
      backgroundColor: '#383838',
      left: '12%',
      top: 'calc(50% - 35px)',
      zIndex: 1,
      boxShadow: '4px 4px 12px rgba(0,0,0,0.15)',
    },
    modelImage: {
      width: 'auto', 
      height: '100%',
      maxHeight: '570px', 
      maxWidth: '100%',  
      objectFit: 'contain',
      zIndex: 2,
      position: 'relative',
    },
    productInfoSide: {
      flex: '1',
      backgroundColor: '#E6E7E8',
      padding: '60px 50px 60px 90px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 0% 100%)',
      marginLeft: '-5%',
      boxSizing: 'border-box',
    },
    collectionText: {
      fontSize: '13px',
      color: '#585858',
      marginBottom: '6px',
      fontWeight: '500',
    },
    productTitle: {
      fontSize: '46px',
      fontWeight: '600',
      color: '#2C2C2C',
      marginBottom: '20px',
      letterSpacing: '0.5px',
    },
    descriptionTitle: {
      fontSize: '10px',
      fontWeight: 'bold',
      color: '#333333',
      textTransform: 'uppercase',
      marginBottom: '8px',
      borderBottom: '1.5px solid #333333',
      display: 'inline-block',
      paddingBottom: '2px',
      letterSpacing: '1px',
    },
    descriptionText: {
      fontSize: '13.5px',
      color: '#4A4A4A',
      lineHeight: 1.65,
      marginBottom: '30px',
      maxWidth: '380px',
    },
    sizeSelector: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '25px',
    },
    sizeLabel: {
      fontSize: '14px',
      color: '#4F4F4F',
      marginRight: '10px',
      fontWeight: '500',
    },
    sizeOption: {
      backgroundColor: '#222222',
      color: 'white',
      padding: '6px 14px',
      borderRadius: '15px',
      fontSize: '13px',
      fontWeight: 'bold',
    },
    price: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#202020',
      marginBottom: '28px',
    },
    buyNowButton: {
      backgroundColor: '#1A1A1A',
      color: 'white',
      padding: '12px 25px',
      fontSize: '14px',
      fontWeight: 'bold',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      textAlign: 'center',
      width: '150px',
      transition: 'background-color 0.2s ease',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    },
    featuresBar: {
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'flex-start',
      padding: '45px 30px',
      backgroundColor: '#FCFCFC',
      borderTop: '1px solid #EDEDED',
    },
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      textAlign: 'left',
      flexBasis: '230px',
      flexGrow: 0,
      padding: '0 10px',
    },
    featureTextContainer: {
      display: 'flex',
      flexDirection: 'column',
    },
    featureTitle: {
      fontSize: '14.5px',
      fontWeight: 'bold',
      color: '#303030',
      marginBottom: '3px',
    },
    featureSubtitle: {
      fontSize: '12px',
      color: '#555555',
      lineHeight: 1.3,
    },
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.heroSection}>
        <div style={styles.modelDisplaySide}>
          <div style={styles.plusVertical}></div>
          <div style={styles.plusHorizontal}></div>
          
          <img 
            src="public/image.png" 
            alt="Model in Peaky Blinders attire" 
            style={styles.modelImage} 
          />
        </div>

        <div style={styles.productInfoSide}>
          <p style={styles.collectionText}>Women Collection</p>
          <h1 style={styles.productTitle}>Peaky Blinders</h1>
          <h2 style={styles.descriptionTitle}>DESCRIPTION</h2>
          <p style={styles.descriptionText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque
            duis ultrices sollicitudin. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Scelerisque duis.
          </p>
          <div style={styles.sizeSelector}>
            <span style={styles.sizeLabel}>Size:</span>
            <span style={styles.sizeOption}>M</span>
          </div>
          <p style={styles.price}>$100.00</p>
          <button 
            style={styles.buyNowButton} 
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#000000'} 
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1A1A1A'}
          >
            Buy Now
          </button>
        </div>
      </div>

      <div style={styles.featuresBar}>
        <div style={styles.featureItem}>
          <HighQualityIcon />
          <div style={styles.featureTextContainer}>
            <p style={styles.featureTitle}>High Quality</p>
            <p style={styles.featureSubtitle}>crafted from top materials</p>
          </div>
        </div>
        <div style={styles.featureItem}>
          <WarrantyIcon />
          <div style={styles.featureTextContainer}>
            <p style={styles.featureTitle}>Warranty Protection</p>
            <p style={styles.featureSubtitle}>Over 2 years</p>
          </div>
        </div>
        <div style={styles.featureItem}>
          <FreeShippingIcon />
          <div style={styles.featureTextContainer}>
            <p style={styles.featureTitle}>Free Shipping</p>
            <p style={styles.featureSubtitle}>Order over 150 $</p>
          </div>
        </div>
        <div style={styles.featureItem}>
          <SupportIcon />
          <div style={styles.featureTextContainer}>
            <p style={styles.featureTitle}>24 / 7 Support</p>
            <p style={styles.featureSubtitle}>Dedicated support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeakyBlindersCollection;