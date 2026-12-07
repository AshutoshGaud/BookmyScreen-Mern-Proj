import React from "react";
import Slider from "react-slick";
import { banners } from "../../utils/constants";

const BannerSlider = () => {
  const settings = {
    centerMode: true,
    centerPadding: "200px",
    slidesToShow: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 800,
    arrows: true,
    dots: true,

    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerMode: false,
          centerPadding: "0px",
          slidesToShow: 1,
          arrows: false,
          dots: true,
        },
      },
    ],
  };

  return (
    <div className="w-full bg-white py-3 md:py-6 overflow-hidden">
      <div className="mx-auto px-2 md:px-4">
        <Slider {...settings}>
          {banners.map((banner, i) => (
            <div key={i} className="px-1 md:px-2">
              <img
                src={banner}
                alt={`banner-${i}`}
                className="w-full h-auto max-h-[300px] rounded-xl object-contain"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default BannerSlider;
