import React from 'react';
import '../styles/InstagramFeed.css';

const imagesData = [
  { src: "/public/Instagram/dress 1.png", srcPlaceholder: "3000x5600", altText: "Model in beige trench coat" },
  { src: "/public/Instagram/dress 2.png", srcPlaceholder: "3000x5600", altText: "Model in grey sweater and pants" },
  { src: "/public/Instagram/dress 3.png", srcPlaceholder: "3000x5600", altText: "Model in colorful top and denim shorts" },
  { src: "/public/Instagram/dress 4.png", srcPlaceholder: "3000x5600", altText: "Model in plaid shirt and red pants" },
  { src: "/public/Instagram/dress 5.png", srcPlaceholder: "3000x5600", altText: "Model in elegant blue dress" },
  { src: "/public/Instagram/dress 6.png", srcPlaceholder: "3000x5600", altText: "Model in blazer and sunglasses" },
  { src: "/public/Instagram/dress 7.png", srcPlaceholder: "3000x5600", altText: "Model in flowing pink dress" },
];

const InstagramFeedSection = () => {
  const sectionStyle = {
    width: '100%',
      padding: '60px 20px',
      backgroundColor: '#fff',
      textAlign: 'center',
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif"
  };

  const titleStyle = {
    fontFamily: 'Georgia, "Times New Roman", Times, serif',
      fontSize: '2.8em',
      fontWeight: 'normal',
      color: '#333',
      marginBottom: '15px',
  };

  const subtitleStyle = {
   fontSize: '1em',
      color: '#777',
      lineHeight: '1.6',
      maxWidth: '600px', 
      margin: '0 auto 40px auto',
  };

  const galleryContainer = {
    display:'flex',
    width:'100%',
    overflowX:'auto',
    paddingLeft: '20px',
    paddingRight: '20px',
    paddingBottom: '5px',
    WebkitOverflowScrolling: 'touch',
  };

  const imagewrapper = {
    flex: '1',
    width:'200px',
    flexShrink:'0',
    overflow:'hidden',
    height: '380px',
    position: 'relative',
  };

  const image = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  };

  const imageRowStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
    paddingLeft: '20px',
    paddingRight: '20px',
  };

  const oddImageContainerStyle = {
    height: '300px',
    width: '220px',
    flexShrink: 0,
    overflow: 'hidden',
    marginRight: '10px',
  };

  const evenImageContainerStyle = {
    height: '160px',       
    width: '80px',         
    flexShrink: 0,
    overflow: 'hidden',
    marginRight: '10px',
  }

  const imageContainerStyle = {
    height: '280px',
    flexShrink: 0,
    overflow: 'hidden',
  };

  const imageStyle = {
    height: '100%',
    width: '100%', 
    objectFit: 'cover', 
    display: 'block',
  };

  return (
    <div style={sectionStyle}>
      <h2 style={titleStyle}>Follow Us On Instagram</h2>
      <p style={subtitleStyle}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis
        ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin
      </p>
      <div style={imageRowStyle}>
        {imagesData.map((image, index) => (
          <div key={index} style={imageContainerStyle}>
            <img
              src={image.src}
              alt={image.altText}
              style={imageStyle}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstagramFeedSection;