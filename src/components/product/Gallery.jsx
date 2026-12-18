import { useState } from "react";
import Image from "../common/Image";

const Gallery = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="bg-[#F5F5F3] aspect-square overflow-hidden">
        <Image
          src={images[activeIndex]}
          alt="Product"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-4 gap-x-4 mt-4">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`bg-[#F5F5F3] aspect-square overflow-hidden border ${
              activeIndex === index ? "border-[#262626]" : "border-transparent"
            }`}
          >
            <Image
              src={image}
              alt={`Product ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
