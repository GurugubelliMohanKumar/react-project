import React, { useState, useRef } from 'react';
import { gsap } from 'gsap';
import './index.css';

function App() {
  // Icon center positions
  const centers = [25, 141.666, 258.332, 375];
  const emojis = ['😎', '😉', '😍', '😁'];
  const quotes = [
    'Where there is Hard Work There is a success',
    'Dream big, work hard, stay focused',
    'Success is not final, failure is not fatal',
    'Believe you can and you\'re halfway there'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [messageColor, setMessageColor] = useState('#333');
  const [currentEmoji, setCurrentEmoji] = useState(emojis[0]);
  const timelineRef = useRef(null);

  const handleIconClick = (newIndex) => {
    if (newIndex === currentIndex) return;

    const moveAmount = centers[newIndex] - 25;

    // Animate the timeline
    gsap.to(timelineRef.current, {
      x: -moveAmount,
      duration: 0.5,
      ease: "power2.out"
    });

    setCurrentIndex(newIndex);
    setCurrentEmoji(emojis[newIndex]);
  };

  const handleAccept = () => {
    setMessage('Thank you for your acceptance');
    setMessageColor('#4CAF50');
  };

  const handleDeny = () => {
    setMessage('Sorry, we will do our best for the next time');
    setMessageColor('#f44336');
  };

  return (
    <div className="main-section">
      <div className="background"></div>
      <div className="top-left">
        <div className="pill">Hello</div>
              <h1 className="main-heading">Welcome...!</h1>
        <div className="label">You are on slide {currentIndex + 1}</div>
      </div>
   
      <div className="main-content">
        <div className="left-content">
                  <h2 className="sub-heading">{quotes[currentIndex]}</h2>
                  <p className="subtitle">Kwan The Smart...</p>
        </div>
        <div className="right-content">
          <div className="animation-box">
            <div className="emoji">{currentEmoji}</div>
          </div>
        </div>
      </div>
      <div className="timeline-container">
        <div ref={timelineRef} className="timeline">
          {[0, 1, 2, 3].map(index => (
            <div
              key={index}
              className={`icon ${index === currentIndex ? 'active' : ''}`}
              onClick={() => handleIconClick(index)}
            >
              {index + 1}
            </div>
          ))}
        </div>
        <div className="intersection-lines">
          <div className="vertical-line"></div>
          <div className="horizontal-line"></div>
          <div className="point-ball"></div>
        </div>
      </div>
      <div className="buttons">
        <button className="pill-button accept-button" onClick={handleAccept}>Accept</button>
        <button className="pill-button deny-button" onClick={handleDeny}>Deny</button>
      </div>
      <div className="message" style={{ color: messageColor }}>{message}</div>
    </div>
  );
}

export default App;