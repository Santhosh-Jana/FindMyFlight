import Slider from "react-slick";
import '../FMFsearchcomponent/fmfmain.css'
function FlightSliderCard({children}) {
    const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    vertical: true,
    verticalSwiping: true,
    beforeChange: function(currentSlide, nextSlide) {
      console.log("before change", currentSlide, nextSlide);
    },
    afterChange: function(currentSlide) {
      console.log("after change", currentSlide );
    }
  };
  return (
     <div className="slider-container" style={{ width: '800px' }} >
      <Slider {...settings}>
        {children}
      </Slider>
    </div>
  )
}

export default FlightSliderCard