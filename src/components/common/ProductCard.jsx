import { Link } from "react-router-dom";
import Image from "./Image";
import Flex from "./Flex";
import useOpenCard from "../../hooks/useOpenCard";
import { FaHeart, FaShoppingCart, FaSyncAlt } from "react-icons/fa";

const ProductCard = ({ id, src, name, price, color, badge, onAddToCart }) => {
  const { openCardId, setOpenCardId } = useOpenCard();

  const cardKey = id ?? name;
  const isOpen = openCardId === cardKey;

  const handleImageClick = (e) => {
    const isTouchDevice = window.matchMedia("(hover: none)").matches;

    if (isTouchDevice && !isOpen) {
      e.preventDefault();
      setOpenCardId(cardKey);
    }
  };

  return (
    <div className="group">
      <div className="relative overflow-hidden bg-[#F5F5F3]">
        <Link
          to="/productdetails"
          state={{ product: { name, price, color, image: src } }}
          onClick={handleImageClick}
          className="block"
        >
          <Image
            src={src}
            alt={name}
            className="w-full aspect-square object-cover"
          />
        </Link>

        {badge && (
          <span className="absolute top-5 left-5 bg-[#262626] text-white text-[11px] font-bold py-1 px-6">
            {badge}
          </span>
        )}

        <div
          className={`absolute bottom-0 left-0 w-full bg-white py-5 pr-5 duration-300 ${
            isOpen
              ? "opacity-100"
              : "opacity-0 pointer-events-none md:group-hover:opacity-100 md:group-hover:pointer-events-auto"
          }`}
        >
          <div className="flex flex-col items-end gap-y-3 text-[14px] text-menuTextC">
            <button
              type="button"
              className="flex items-center gap-x-3 cursor-pointer hover:font-bold hover:text-black duration-300"
            >
              Add to Wish List <FaHeart />
            </button>
            <button
              type="button"
              className="flex items-center gap-x-3 cursor-pointer hover:font-bold hover:text-black duration-300"
            >
              Compare <FaSyncAlt />
            </button>
            <button
              type="button"
              onClick={onAddToCart}
              className="flex items-center gap-x-3 cursor-pointer font-bold text-[#262626]"
            >
              Add to Cart <FaShoppingCart />
            </button>
          </div>
        </div>
      </div>

      <Flex className={"justify-between mt-6"}>
        <h3 className="text-[16px] font-bold text-[#262626]">{name}</h3>
        <p className="text-[16px] text-menuTextC">
          ${Number(price).toFixed(2)}
        </p>
      </Flex>
      <p className="text-[16px] text-menuTextC mt-3">{color}</p>
    </div>
  );
};

export default ProductCard;
