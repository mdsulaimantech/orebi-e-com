import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import Gallery from "../product/Gallery";
import ProductTabs from "../product/ProductTabs";
import productImage1 from "../../assets/Minimalist Digital Alarm Clock.png";
import productImage2 from "../../assets/Smart Fitness Tracker.png";
import productImage3 from "../../assets/Woven Storage Baskets.png";
import productImage4 from "../../assets/Totoro Plush Toy.png";
import useCart from "../../hooks/useCart";

const images = [productImage1, productImage2, productImage3, productImage4];

const colors = [
  { name: "Grey", hex: "#B8B8B8" },
  { name: "Red", hex: "#F28B82" },
  { name: "Light Yellow", hex: "#F5F5C8" },
  { name: "Light Gray", hex: "#EFEFEF" },
  { name: "Mint", hex: "#CFF5E0" },
];

const sizes = ["S", "M"];

const accordionItems = ["Features & Details", "Shipping & Returns"];

const reviews = [
  {
    id: 1,
    name: "John Ford",
    rating: 5,
    date: "6 months ago",
    text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s.",
  },
];

const description =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const ProductDetails = () => {
  const { addToCart } = useCart();

  const location = useLocation();

  const product = location.state?.product || {
    name: "Basic Crew Neck Tee",
    price: 44,
    color: "Black",
    image: images[0],
  };

  const [selectedColor, setSelectedColor] = useState(1);
  const [selectedSize, setSelectedSize] = useState("S");
  const [quantity, setQuantity] = useState(1);
  const [openItem, setOpenItem] = useState(null);

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const toggleItem = (item) => {
    setOpenItem((prev) => (prev === item ? null : item));
  };

  return (
    <Container>
      <Breadcrumb
        title="Product Details"
        path={[
          { name: "Home", link: "/" },
          { name: "Shop", link: "/shop" },
          { name: "Product" },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 pb-20">
        <Gallery images={[product.image, ...images.slice(1)]} />

        <div>
          <h2 className="text-[32px] font-bold text-[#262626]">
            {product.name}
          </h2>

          <div className="flex items-center gap-x-2 mt-3 text-[12px] text-menuTextC">
            <div className="flex text-[#F3B71D]">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>
            <span>1 Review</span>
          </div>

          <div className="flex items-center gap-x-4 mt-5 text-[16px]">
            <span className="text-menuTextC line-through">$58.00</span>
            <span className="font-bold text-[#262626]">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-x-6 mt-8 pb-6 border-b border-[#E5E5E5]">
            <p className="w-20 text-[12px] font-bold text-[#262626]">COLOR:</p>

            <div className="flex items-center gap-x-3">
              {colors.map((color, index) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(index)}
                  className={`w-5 h-5 rounded-full border ${
                    selectedColor === index
                      ? "ring-2 ring-offset-2 ring-[#F28B82]"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-x-6 py-6 border-b border-[#E5E5E5]">
            <p className="w-20 text-[12px] font-bold text-[#262626]">SIZE:</p>

            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="border border-[#E5E5E5] bg-white px-4 py-2 text-[14px] text-[#262626] outline-none"
            >
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-x-6 py-6 border-b border-[#E5E5E5]">
            <p className="w-20 text-[12px] font-bold text-[#262626]">
              QUANTITY:
            </p>

            <div className="flex items-center border border-[#E5E5E5] text-[14px]">
              <button
                type="button"
                onClick={decreaseQuantity}
                className="w-9 h-9 hover:bg-[#F5F5F3]"
              >
                -
              </button>

              <span className="w-9 h-9 flex justify-center items-center">
                {quantity}
              </span>

              <button
                type="button"
                onClick={increaseQuantity}
                className="w-9 h-9 hover:bg-[#F5F5F3]"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center gap-x-6 py-6 border-b border-[#E5E5E5]">
            <p className="w-20 text-[12px] font-bold text-[#262626]">STATUS:</p>
            <span className="text-[14px] text-menuTextC">In stock</span>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <button
              type="button"
              className="px-10 py-3 border border-[#262626] text-[12px] font-bold text-[#262626] hover:bg-[#262626] hover:text-white duration-300"
            >
              Add to Wish List
            </button>

            <button
              type="button"
              onClick={() =>
                addToCart(
                  {
                    _id: `detail-${product.name}-${product.image}-${selectedColor}-${selectedSize}`,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    color: colors[selectedColor].name,
                    size: selectedSize,
                  },
                  quantity,
                )
              }
              className="px-10 py-3 bg-[#262626] text-[12px] font-bold text-white hover:bg-black duration-300"
            >
              Add to Cart
            </button>
          </div>

          <div className="mt-10">
            {accordionItems.map((item) => (
              <div key={item} className="border-b border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={() => toggleItem(item)}
                  className="w-full flex justify-between items-center py-5 text-[12px] font-bold text-[#262626]"
                >
                  {item.toUpperCase()}
                  <span>{openItem === item ? "-" : "+"}</span>
                </button>

                {openItem === item && (
                  <p className="pb-5 text-[14px] text-menuTextC">
                    {description}
                  </p>
                )}
              </div>
            ))}
          </div>

          <p className="mt-8 text-[14px] text-menuTextC">{description}</p>
        </div>
      </div>

      <ProductTabs description={description} reviews={reviews} />
    </Container>
  );
};

export default ProductDetails;
