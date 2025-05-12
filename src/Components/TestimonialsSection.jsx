import React, { useRef } from 'react';
import Slider from 'react-slick';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import '../styles/TestimonialsSection.css';

const StarIcon = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "#FFD700" : "#E0E0E0"} 
    width="18px" 
    height="18px"
    style={{ marginRight: '3px' }}
  >
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    <path d="M0 0h24v24H0z" fill="none"/> 
  </svg>
);

const StarRating = ({ rating }) => {
  const totalStars = 5;
  return (
    <div style={{ display: 'flex', marginBottom: '15px' }}>
      {[...Array(totalStars)].map((_, index) => (
        <StarIcon key={index} filled={index < rating} />
      ))}
    </div>
  );
};

const testimonialsData = [
  {
    id: 1,
    avatarUrl: './Avatars/Avatar.png', 
    quote: "Finding the right product was so easy and the support team was incredibly helpful. I'm recommending this to all my friends!",
    rating: 4,
    name: "James K.",
    role: "Designer",
  },
  {
    id: 2,
    avatarUrl: './Avatars/Avatar1.jpg', 
    quote: "You won't regret it. I would like to personally thank you for your outstanding product. Absolutely wonderful!",
    rating: 5,
    name: "Sarah J.",
    role: "Traveler",
  },
  {
    id: 3,
    avatarUrl: './Avatars/Avatar2.webp', 
    quote: "I was looking for this for a long time. Thank you for making it available. The quality is great and the service was excellent.",
    rating: 5,
    name: "Emily R.",
    role: "Entrepreneur",
  },
  {
    id: 4,
    avatarUrl: './Avatars/Avatar3.png',
    quote: "A game-changer for my workflow. Simple to use, yet powerful enough for all my needs. Highly recommended!",
    rating: 5,
    name: "Linda W.",
    role: "Developer",
  },
];

const TestimonialsSection = () => {
  const sliderRef = useRef(null); 

  const sectionStyle = {
    backgroundColor: '#f8f9fa',
    padding: '60px 20px',
    textAlign: 'center',
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    overflow: 'hidden',
  };

  const titleStyle = {
    fontSize: '2.2rem',
    fontWeight: 600,
    color: '#4a4a4a', 
    marginBottom: '10px',
    fontFamily: 'Georgia, "Times New Roman", Times, serif', 
  };

  const subtitleStyle = {
    fontSize: '1rem',
    color: '#777',
    maxWidth: '600px',
    margin: '0 auto 50px auto',
    lineHeight: '1.6',
  };

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '25%',
    focusOnSelect: true,
    arrows: false,
    responsive: [
        {
          breakpoint: 1200,
          settings: {
            centerPadding: '20%',
          }
        },
        {
          breakpoint: 992,
          settings: {
            centerPadding: '150px',
          }
        },
        {
          breakpoint: 768,
          settings: {
            centerPadding: '80px',
          }
        },
        {
          breakpoint: 576,
          settings: {
            centerPadding: '40px',
          }
        }
      ]
  };

  return (
    <section style={sectionStyle} className="testimonials-section-wrapper">
      <h2 style={titleStyle}>This Is What Our Customers Say</h2>
      <p style={subtitleStyle}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis
      </p>

      <div className="testimonials-slider-container"> 
        <Slider ref={sliderRef} {...sliderSettings}>
          {testimonialsData.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-slide-item"> 
              <div className="testimonial-card">
                <div className="testimonial-card-image-container">
                  <div className="image-background-accent"></div> 
                  <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    className="testimonial-avatar"
                  />
                </div>
                <div className="testimonial-card-content">
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <StarRating rating={testimonial.rating} />
                  <hr className="testimonial-divider" />
                  <h3 className="testimonial-name">{testimonial.name}</h3>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="testimonial-navigation-external">
        <button
          className="custom-testimonial-arrow custom-testimonial-prev"
          onClick={() => sliderRef.current?.slickPrev()}
          aria-label="Previous Testimonial"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          className="custom-testimonial-arrow custom-testimonial-next"
          onClick={() => sliderRef.current?.slickNext()}
          aria-label="Next Testimonial"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default TestimonialsSection;