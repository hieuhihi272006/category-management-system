import SliderModule from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";
import { getBanner } from "../../services/productService";
export default function Banner() {
  const Slider = SliderModule.default;
  const [banners, setBanner] = useState([]);

  useEffect(() => {
    const loadBanner = async () => {
      try {
        const data = await getBanner();
        setBanner(data);
      } catch (error) {
        console.log(error);
      }
    };
    loadBanner();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
  };
  return (
    <>
      <div className="container mt-5 pt-5">
        {" "}
        <Slider {...settings}>
          {banners.map((item, index) => (
            <div key={index} className="mt-3">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-100 rounded-3"
                style={{ height: "400px", objectFit: "cover" }}
              ></img>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
}
