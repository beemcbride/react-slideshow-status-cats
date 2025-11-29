import React, { useState, useEffect } from "react";

const Slideshow = ({ slides, statusCatUrl, statusCodeUrl, setSlideMethods }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const goToPreviousSlide = () => {
      setCurrentIndex(prev => (prev - 1 + slides.length) % slides.length);
    };
  
    const goToNextSlide = () => {
      setCurrentIndex(prev => (prev + 1) % slides.length);
    };

    // Setting slide control methods in App.js
    setSlideMethods(goToPreviousSlide, goToNextSlide);

    // Interval for automatic slide change
    const timer = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => {
      clearInterval(timer);
    };
  }, [setSlideMethods, slides.length]);

  const currentSlide = slides[currentIndex];

  return (
    <div className="slide active">
      <img
        className="lazy"
        src={statusCatUrl + currentSlide.code}
        alt={currentSlide.caption}
      />
      <div>
        <h4 className="caption">
          HTTP Status {currentSlide.code} Cat: {currentSlide.caption}
        </h4>
        <p>
          For more information, please visit mdn web docs for&nbsp;
          <a
            href={statusCodeUrl + currentSlide.code}
            target="_blank"
            rel="noreferrer"
          >
            HTTP status code {currentSlide.code}
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default Slideshow;