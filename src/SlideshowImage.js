import React, { useEffect, useCallback } from "react";
import { Slide } from "react-slideshow-image";
import "./App.css";
import "react-slideshow-image/dist/styles.css";

const SlideshowImage = ({
  slides,
  statusCatUrl,
  statusCodeUrl,
  slideRef,
  setSlideMethods,
}) => {
  const goToPreviousSlide = useCallback(() => {
    slideRef.current.goBack();
  }, [slideRef]);

  const goToNextSlide = useCallback(() => {
    slideRef.current.goNext();
  }, [slideRef]);
  useEffect(() => {
    setSlideMethods(goToPreviousSlide, goToNextSlide);

    return () => {
      setSlideMethods(
        () => {},
        () => {}
      );
    };
  }, [setSlideMethods, goToPreviousSlide, goToNextSlide]);

  const properties = {
    duration: 5000,
    autoplay: false,
    transitionDuration: 500,
    arrows: false,
    infinite: true,
    easing: "ease",
    indicators: (i) => <div className="indicator">{i + 1}</div>,
  };

  return (
    <Slide ref={slideRef} {...properties}>
      {slides.map((each, index) => (
        <div key={index} className="each-slide">
          <img
            className="lazy"
            src={statusCatUrl + each.code}
            alt={each.caption}
          />
          <h4>
            HTTP Status {each.code} Cat: {each.caption}
          </h4>
          <p>
            For more information, please visit mdn web docs for&nbsp;
            <a
              href={statusCodeUrl + each.code}
              target="_blank"
              rel="noreferrer"
            >
              HTTP status code {each.code}
            </a>
            .
          </p>
        </div>
      ))}
    </Slide>
  );
};

export default SlideshowImage;
