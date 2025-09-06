import React, { useState, useEffect } from 'react';
import '../styles/FashionDeals.css'; // Link to the CSS file

// --- Data for the slides ---
const slides = [
  {
    imageUrl: '/models/model1.jpg',
    caption: "01 — Spring Sale",
    discount: "30% OFF",
  },
  {
    imageUrl: '/models/model2.jpg',
  },
  {
    imageUrl: '/models/model3.jpg',
  },
];

const FashionDeals = () => {
  // --- Countdown Timer Logic ---
  const calculateTimeLeft = () => {
    const targetDate = new Date();
    // Set target date to 2 days, 6 hours, 5 mins, 30 secs from now
    targetDate.setDate(targetDate.getDate() + 2);
    targetDate.setHours(targetDate.getHours() + 6);
    targetDate.setMinutes(targetDate.getMinutes() + 5);
    targetDate.setSeconds(targetDate.getSeconds() + 30);

    const difference = +targetDate - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearTimeout(timer);
  });

  const formatNumber = (num) => num.toString().padStart(2, '0');

  // --- Image Slider Logic ---
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className="deals-container">
      <div className="deals-info">
        <h1 className="deals-title">Deals Of The Month</h1>
        <p className="deals-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
          duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
          sollicitudin
        </p>
        <button className="buy-now-btn">Buy Now</button>
        <h2 className="hurry-text">Hurry, Before It's Too Late!</h2>
        <div className="countdown">
          <div className="timer-box">
            <span className="timer-number">{formatNumber(timeLeft.days || 0)}</span>
            <span className="timer-label">Days</span>
          </div>
          <div className="timer-box">
            <span className="timer-number">{formatNumber(timeLeft.hours || 0)}</span>
            <span className="timer-label">Hr</span>
          </div>
          <div className="timer-box">
            <span className="timer-number">{formatNumber(timeLeft.minutes || 0)}</span>
            <span className="timer-label">Mins</span>
          </div>
          <div className="timer-box">
            <span className="timer-number">{formatNumber(timeLeft.seconds || 0)}</span>
            <span className="timer-label">Sec</span>
          </div>
        </div>
      </div>

      <div className="slider-section">
        <div className="slider">
          <div
            className="slides-container"
            style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
          >
            {slides.map((slide, index) => (
              <div className="slide" key={index}>
                <img
                  src={slide.imageUrl}
                  alt={`Deal ${index + 1}`}
                  className="slide-image"
                />
                {slide.caption && (
                  <div className="slide-caption">
                    <p className="slide-caption-text">{slide.caption}</p>
                    <p className="discount-text">{slide.discount}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="slider-controls">
          <div className="slider-arrows">
            <button
              onClick={goToPrevious}
              className="arrow-btn"
              aria-label="Previous Slide"
            >
              &lsaquo;
            </button>
            <button
              onClick={goToNext}
              className="arrow-btn"
              aria-label="Next Slide"
            >
              &rsaquo;
            </button>
          </div>
          <div className="dots">
            {slides.map((_, idx) => (
              <div
                key={idx}
                className={`dot ${currentIndex === idx ? 'active' : ''}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FashionDeals;
