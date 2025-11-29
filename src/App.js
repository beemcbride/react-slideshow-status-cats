import React, { Component, createRef } from "react";
import Slideshow from "./Slideshow.js";
import SlideshowImage from "./SlideshowImage.js";
import "./App.css";
import "react-slideshow-image/dist/styles.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.slideRef = createRef();
    this.currentSlideMethods = {
      current: {
      goToPreviousSlide: () => console.log('Previous slide method not yet initialized.'),
      goToNextSlide: () => console.log('Next slide method not yet initialized.')
    }};
    this.state = {
      // Hardcoded variable to determine if we are using the react-slideshow-image library component (= true)
      // or the homebrewed Slideshow component (= false).
      useSlideshowImage: false,
    };
  }

  render() {
    const slides = [
      {
        code: "102",
        caption: "Processing",
      },
      {
        code: "200",
        caption: "OK",
      },
      {
        code: "201",
        caption: "Created",
      },
      {
        code: "400",
        caption: "Bad Request",
      },
      {
        code: "401",
        caption: "Unauthorized",
      },
      {
        code: "403",
        caption: "Forbidden",
      },
      {
        code: "404",
        caption: "Not Found",
      },
      {
        code: "408",
        caption: "Request Timeout",
      },
      {
        code: "418",
        caption: "I'm a teapot",
      },
      {
        code: "500",
        caption: "Internal Server Error",
      },
    ];
    const statusCatUrl = "https://http.cat/";
    const statusCodeUrl =
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/";

    return (
      <div className="App">
        <h3>🍔 HTTP Status Cats Slideshow 🍔</h3>
        <div className="slide-container">
          {this.state.useSlideshowImage ? (
            <SlideshowImage
              slides={slides}
              statusCatUrl={statusCatUrl}
              statusCodeUrl={statusCodeUrl}
              slideRef={this.slideRef}
              setSlideMethods={(goBack, goNext) => {
                this.currentSlideMethods.current = { goToPreviousSlide: goBack, goToNextSlide: goNext };
              }}
            />
          ) : (
            <Slideshow
              slides={slides}
              statusCatUrl={statusCatUrl}
              statusCodeUrl={statusCodeUrl}
              setSlideMethods={(goBack, goNext) => {
                this.currentSlideMethods.current = { goToPreviousSlide: goBack, goToNextSlide: goNext };
              }}
            />
          )}
        </div>
        <div className="slide-container buttons">
          <button onClick={() => this.currentSlideMethods.current.goToPreviousSlide()}>Previous</button>
          <button onClick={() => this.currentSlideMethods.current.goToNextSlide()}>Next</button>
        </div>
      </div>
    );
  }
}

export default App;
