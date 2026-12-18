import { Link } from "react-router-dom";
import { FaXmark } from "react-icons/fa6";
import Image from "../common/Image";
import useCart from "../../hooks/useCart";

const CartPopup = ({ onClose }) => {
  const { cartItems, removeFromCart, totalPrice } = useCart();
  return (
    <div className="absolute top-full right-0 w-90 max-w-[90vw] bg-white z-50 shadow-md cursor-default">
      <div className="max-h-60 overflow-y-auto">
        {cartItems.length === 0 ? (
          <p className="bg-[#F5F5F3] py-8 text-center text-[14px] text-menuTextC">
            Your cart is empty
          </p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center gap-x-5 bg-[#F5F5F3] p-5"
            >
              <Image
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover bg-[#D9D9D9]"
              />
              <div className="flex-1">
                <h3 className="text-[14px] font-bold text-[#262626]">
                  {item.name}
                </h3>
                <p className="text-[14px] font-bold text-[#262626] mt-3">
                  ${Number(item.price).toFixed(2)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(item._id)}
                className="cursor-pointer"
              >
                <FaXmark />
              </button>
            </div>
          ))
        )}
      </div>
      <div className="p-5">
        <p className="text-[16px] text-menuTextC">
          Subtotal:{" "}
          <span className="font-bold text-[#262626]">
            ${totalPrice.toFixed(2)}
          </span>
        </p>
        <div className="flex gap-x-5 mt-5">
          <Link
            to={"/cart"}
            onClick={onClose}
            className="flex-1 h-12.5 flex items-center justify-center border border-[#262626] text-[#262626] text-[14px] font-bold"
          >
            View Cart
          </Link>
          <Link
            to={"/checkout"}
            onClick={onClose}
            className="flex-1 h-12.5 flex items-center justify-center bg-[#262626] text-white text-[14px] font-bold"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPopup;
