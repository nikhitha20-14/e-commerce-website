import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"; 

import '../styles/DealsoftheMonthCard.css'; 

const NextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow custom-next-arrow`} 
      style={{ ...style }} 
      onClick={onClick}
    >
      <svg viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L7 7L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );
};

const PrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow custom-prev-arrow`} 
      style={{ ...style }}
      onClick={onClick}
    >
      <svg viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 1L1 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );
};


const DealsComponent = () => {

  const initialTime = { days: 2, hours: 6, minutes: 5, seconds: 30 };
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    const calculateTimeLeft = () => {

      setTimeLeft(prevTime => {
        let { days, hours, minutes, seconds } = prevTime;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
              else {
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
              }
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer); 
  }, []);


  const sliderSettings = {
    dots: true, 
    infinite: true,
    speed: 500,
    centerMode: true, 
    slidesToShow: 1,  
    slidesToScroll: 1,
    variableWidth: true, 
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: dots => ( 
      <div className="custom-dots-container">
        <ul> {dots} </ul>
      </div>
    ),
    customPaging: i => ( 
      <button className="custom-dot"></button> 
    )
  };

  const dealsData = [
    { id: 1, image: "/public/model1.jpg", title: "01 — Spring Sale", description: "30% OFF" },
    { id: 2, image: "/public/model2.jpg",},
    { id: 3, image: "/public/model3.jpg",},
  ];


  return (
    <section className="deals-section">
      <div className="deals-container">

        <div className="deals-left-column">
          <h2 className="deals-heading">Deals Of The Month</h2>
          <p className="deals-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin
          </p>
          <button className="buy-now-button">Buy Now</button>

          <div className="countdown-section">
            <h3 className="countdown-heading">Hurry, Before It's Too Late!</h3>
            <div className="timer-container">
              <div className="timer-box">
                <span className="timer-value">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="timer-label">Days</span>
              </div>
              <div className="timer-box">
                <span className="timer-value">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="timer-label">Hr</span>
              </div>
              <div className="timer-box">
                <span className="timer-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="timer-label">Mins</span>
              </div>
              <div className="timer-box">
                <span className="timer-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="timer-label">Sec</span>
              </div>
            </div>
          </div>
        </div>

        <div className="deals-right-column">
          <Slider {...sliderSettings}>
            {dealsData.map((deal) => (

              <div key={deal.id} className="slide-item-wrapper"> 
                <div className="slide-item">
                  <img src={deal.image} alt={deal.title} className="slide-image" />
                  <div className="slide-overlay">
                    <p className="overlay-title">{deal.title}</p>
                    <h4 className="overlay-text">{deal.description}</h4>
                  </div>
                </div>
              </div>
            ))}
          </Slider>

        </div>
      </div>
    </section>
  );
};

export default DealsComponent;