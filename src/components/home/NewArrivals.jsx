import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "swiper/css";

import Container from "../common/Container";
import ProductCard from "../common/ProductCard";
import useCart from "../../hooks/useCart";

import tee1 from "../../assets/Minimalist Digital Alarm Clock.png";
import tee2 from "../../assets/Smart Fitness Tracker.png";
import tee3 from "../../assets/Woven Storage Baskets.png";
import tee4 from "../../assets/Totoro Plush Toy.png";

const products = [
  {
    id: 1,
    src: tee1,
    name: "Minimalist Digital Alarm Clock",
    price: 60,
    color: "Black",
    badge: "New",
  },
  {
    id: 2,
    src: tee2,
    name: "Smart Fitness Tracker",
    price: 54,
    color: "Black",
    badge: "New",
  },
  {
    id: 3,
    src: tee3,
    name: "Woven Storage Baskets",
    price: 50,
    color: "Black",
    badge: "New",
  },
  {
    id: 4,
    src: tee4,
    name: "Totoro Plush Toy",
    price: 44,
    color: "Black",
    badge: "New",
  },
];

const NewArrivals = () => {
  const { addToCart } = useCart();

  return (
    <div className="pb-10 md:pb-16">
      <Container className="relative">
        <h2 className="text-3xl md:text-[39px] font-bold text-[#080a0c] mb-8 md:mb-12">
          New Arrivals
        </h2>

        <button
          type="button"
          className="new-arrivals-prev absolute left-2 top-[50%] z-10 w-10 h-10 rounded-full bg-[#979797]/60 text-white flex items-center justify-center cursor-pointer hover:bg-[#262626] duration-300 [&.swiper-button-lock]:hidden"
        >
          <FaArrowLeft />
        </button>

        <button
          type="button"
          className="new-arrivals-next absolute right-2 top-[50%] z-10 w-10 h-10 rounded-full bg-[#979797]/60 text-white flex items-center justify-center cursor-pointer hover:bg-[#262626] duration-300 [&.swiper-button-lock]:hidden"
        >
          <FaArrowRight />
        </button>

        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            prevEl: ".new-arrivals-prev",
            nextEl: ".new-arrivals-next",
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {products.map((item) => (
            <SwiperSlide key={item.id}>
              <ProductCard
                src={item.src}
                name={item.name}
                price={item.price}
                color={item.color}
                badge={item.badge}
                onAddToCart={() =>
                  addToCart(
                    {
                      _id: `new-${item.id}`,
                      name: item.name,
                      price: item.price,
                      image: item.src,
                      color: item.color,
                    },
                    1,
                  )
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};

export default NewArrivals;
