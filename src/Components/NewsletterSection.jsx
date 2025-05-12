import React from 'react';
import '../styles/NewsletterSection.css';

const NewsletterSection = () => {
  const sectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '60px 20px',
    backgroundColor: '#fff',
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
  };

  const contentWrapperStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: '1200px',
    gap: '30px',
  };

  const modelImageStyle = {
    maxWidth: '250px',
    height: 'auto',
    objectFit: 'contain',
    flexShrink: 0, 
  };

  const newsletterBlockStyle = {
    backgroundColor: '#ffffff',
    padding: '40px 50px',
    borderRadius: '8px',
    boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.07)',
    textAlign: 'center',
    maxWidth: '500px',
    flexGrow: 1,
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 500,
    color: '#333',
    marginBottom: '15px',
    fontFamily: 'Georgia, "Times New Roman", Times, serif',
  };

  const subtitleStyle = {
    fontSize: '0.9rem',
    color: '#777',
    lineHeight: '1.6',
    marginBottom: '25px',
    maxWidth: '400px',
    margin: '0 auto 25px auto',
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '15px',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '0.9rem',
    boxSizing: 'border-box',
  };

  const buttonStyle = {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '12px 30px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  };

  return (
    <>
      <section style={sectionStyle}>
        <div style={contentWrapperStyle}>

          <img
            src="Newsletter/image 2.png" 
            alt="Model in yellow coat"
            style={modelImageStyle}
          />

          <div style={newsletterBlockStyle}>
            <h2 style={titleStyle}>Subscribe To Our Newsletter</h2>
            <p style={subtitleStyle}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis
              ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin
            </p>
            <form style={formStyle} onSubmit={(e) => e.preventDefault()}> 
              <input
                type="email"
                placeholder="michael@ymail.com" 
                style={inputStyle}
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                style={buttonStyle}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#333'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000000'}
              >
                Subscribe Now
              </button>
            </form>
          </div>

          <img
            src="Newsletter/image 3.png" 
            alt="Model in grey coat"
            style={modelImageStyle}
          />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-content-wrapper">
          <div className="footer-upper">
            <div className="footer-logo">FASCO</div>
            <nav className="footer-nav">
              <a href="#" className="footer-nav-link">Support Center</a>
              <a href="#" className="footer-nav-link">Invoicing</a>
              <a href="#" className="footer-nav-link">Contract</a>
              <a href="#" className="footer-nav-link">Careers</a>
              <a href="#" className="footer-nav-link">Blog</a>
              <a href="#" className="footer-nav-link">FAQs</a>
            </nav>
          </div>
          <div className="footer-lower">
            <p className="footer-copyright">
              Copyright © 2022 Xpro. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default NewsletterSection;