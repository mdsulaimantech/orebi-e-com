import { Link } from "react-router-dom";
import { FaXmark } from "react-icons/fa6";
import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import Image from "../common/Image";
import useCart from "../../hooks/useCart";

const SHIPPING_FEE = 10;

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  const grandTotal = totalPrice + SHIPPING_FEE;

  return (
    <Container>
      <Breadcrumb
        title="Cart"
        path={[{ name: "Home", link: "/" }, { name: "Cart" }]}
      />

      {cartItems.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-[16px] text-menuTextC">Your cart is empty</p>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center mt-8 px-10 py-3 bg-[#262626] text-white text-[12px] font-bold hover:bg-black duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="pb-24">
          <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] gap-x-6 bg-[#F5F5F3] px-6 py-5 text-[14px] font-bold text-[#262626]">
            <p>Product</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
          </div>

          <div>
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-x-6 gap-y-4 items-center px-6 py-6 border-b border-[#E5E5E5]"
              >
                <div className="flex items-center gap-x-5">
                  <button
                    type="button"
                    onClick={() => removeFromCart(item._id)}
                    className="shrink-0 w-6 h-6 flex justify-center items-center text-[14px] text-[#262626] cursor-pointer"
                    aria-label="Remove item"
                  >
                    <FaXmark />
                  </button>
                  <Image
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover bg-[#F5F5F3]"
                  />
                  <h3 className="text-[14px] font-bold text-[#262626]">
                    {item.name}
                  </h3>
                </div>

                <p className="text-[14px] text-[#262626]">
                  <span className="md:hidden font-bold mr-2">Price:</span>$
                  {Number(item.price).toFixed(2)}
                </p>

                <div className="flex items-center border border-[#E5E5E5] w-fit text-[14px]">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="w-9 h-9 hover:bg-[#F5F5F3]"
                  >
                    -
                  </button>
                  <span className="w-9 h-9 flex justify-center items-center">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="w-9 h-9 hover:bg-[#F5F5F3]"
                  >
                    +
                  </button>
                </div>

                <p className="text-[14px] font-bold text-[#262626]">
                  <span className="md:hidden font-bold mr-2">Total:</span>$
                  {(Number(item.price) * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-12">
            <div className="w-full max-w-105 border border-[#E5E5E5] p-8">
              <h3 className="text-[18px] font-bold text-[#262626] pb-5 border-b border-[#E5E5E5]">
                Cart totals
              </h3>

              <div className="flex justify-between py-4 border-b border-[#E5E5E5] text-[14px]">
                <span className="font-bold text-[#262626]">Subtotal</span>
                <span className="text-menuTextC">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between py-4 border-b border-[#E5E5E5] text-[14px]">
                <span className="font-bold text-[#262626]">Shipping</span>
                <span className="text-menuTextC">
                  ${SHIPPING_FEE.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between py-4 text-[14px]">
                <span className="font-bold text-[#262626]">Total</span>
                <span className="text-menuTextC">${grandTotal.toFixed(2)}</span>
              </div>

              <Link
                to="/checkout"
                className="block w-full mt-6 py-4 bg-[#262626] text-white text-center text-[12px] font-bold hover:bg-black duration-300"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default Cart;
