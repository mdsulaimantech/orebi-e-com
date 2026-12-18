import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import useCart from "../../hooks/useCart";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Banner = () => {
  const { addToCart } = useCart();

  const bannerProduct = {
    _id: "banner-1",
    name: "Basic Crew Neck Tee",
    price: 44,
    image: "/src/assets/Banner.png",
    color: "Black",
  };
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={0}
      slidesPerView={1}
      loop={true}
      speed={800}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      navigation={true}
      pagination={{
        clickable: true,
      }}
      className="mySwiper"
    >
      <SwiperSlide>
        <div
          onClick={() => addToCart(bannerProduct, 1)}
          className="w-full aspect-1882/1006 sm:aspect-auto sm:h-80 md:h-112 lg:h-150 bg-[url(/src/assets/Banner.png)] bg-no-repeat bg-contain sm:bg-cover bg-center"
        ></div>
      </SwiperSlide>

      <SwiperSlide>
        <div
          onClick={() => addToCart(bannerProduct, 1)}
          className="w-full aspect-1882/1006 sm:aspect-auto sm:h-80 md:h-112 lg:h-150 bg-[url(/src/assets/Banner.png)] bg-no-repeat bg-contain sm:bg-cover bg-center"
        ></div>
      </SwiperSlide>

      <SwiperSlide>
        <div
          onClick={() => addToCart(bannerProduct, 1)}
          className="w-full aspect-1882/1006 sm:aspect-auto sm:h-80 md:h-112 lg:h-150 bg-[url(/src/assets/Banner.png)] bg-no-repeat bg-contain sm:bg-cover bg-center"
        ></div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Banner;
