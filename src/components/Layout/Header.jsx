import { useState } from "react";
import { CATEGORY_LIST } from "../../constants/menu-list";

import Container from "../common/Container";
import Flex from "../common/Flex";
import logo from "/src/assets/logo.png";
import Image from "../common/Image";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaBarsStaggered, FaUser } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import useAuth from "../../hooks/useAuth";
import CartPopup from "../cart/CartPopup";
import { FaCaretDown, FaShoppingCart, FaAngleRight } from "react-icons/fa";
import useCart from "../../hooks/useCart";
import { FaMoon, FaSun } from "react-icons/fa";


const Header = () => {
  const [showCategory, setShowCategory] = useState(false);
  const { user, logout } = useAuth();
  const [showAccount, setShowAccount] = useState(false);
  const { isCartOpen, openCart, closeCart } = useCart();
  const [showMenu, setShowMenu] = useState(false);


  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const trimmed = searchText.trim();

    if (!trimmed) return;

    navigate(`/shop?search=${encodeURIComponent(trimmed)}`);

    setSearchText("");
  };

  return (
    <>
      <div className="py-8">
        <Container>
          <Flex className={`justify-between flex-wrap`}>
            <div className="w-1/2 md:w-[40%]">
              <Link to={"/"}>
                <Image src={logo} alt={logo} />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden text-2xl cursor-pointer"
            >
              <FaBars />
            </button>

            <div
              onClick={() => setShowMenu(false)}
              className={`${showMenu ? "block" : "hidden"} w-full mt-6 md:block md:w-[60%] md:mt-0`}
            >
              <ul className="flex flex-col gap-y-4 md:flex-row md:items-center md:gap-y-0 md:gap-x-10">
                <li className="text-[14px] font-normal hover:font-bold hover:text-black text-menuTextC duration-300">
                  <Link to={"/"}>Home</Link>
                </li>

                <li className="text-[14px] font-normal hover:font-bold text hover:text-black text-menuTextC duration-300">
                  <Link to={"/Shop"}>Shop</Link>
                </li>

                <li className="text-[14px] font-normal hover:font-bold text hover:text-black text-menuTextC duration-300">
                  <Link to={"/about"}>About</Link>
                </li>

                <li className="text-[14px] font-normal hover:font-bold text hover:text-black text-menuTextC duration-300">
                  <Link to={"/contact"}>Contact</Link>
                </li>
              </ul>
            </div>
          </Flex>
        </Container>
      </div>

      <div className={"py-8 border-y border-2 border-[#979797] bg-[#F5F5F3]"}>
        <Container>
          <Flex className={"justify-between flex-wrap gap-y-4"}>
            <div
              onMouseEnter={() => setShowCategory(true)}
              onMouseLeave={() => setShowCategory(false)}
              className="flex gap-x-3 items-center relative cursor-pointer pb-8 -mb-8"
            >
              <FaBarsStaggered />
              Shop by Category
              {showCategory && (
                <ul className="absolute top-full left-0 w-44 md:w-66 bg-[#262626] z-50">
                  {CATEGORY_LIST.map((item, index) => (
                    <li
                      key={index}
                      className="border-b border-white/10 last:border-b-0"
                    >
                      <Link
                        to={"/shop"}
                        onClick={() => setShowCategory(false)}
                        className="flex items-center justify-between py-2.5 px-4 text-[12px] md:py-3.5 md:px-5 md:text-[13px] text-white/70 hover:font-bold hover:text-white md:hover:pl-8 duration-300"
                      >
                        {item}
                        <FaAngleRight />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <form
              onSubmit={handleSearch}
              className="relative w-full order-last md:order-0 md:w-auto"
            >
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full md:w-80 lg:w-120 py-2 px-3 bg-white rounded-md focus:outline-none"
                placeholder="Search Products"
              />

              <button
                type="submit"
                aria-label="Search"
                className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl cursor-pointer"
              >
                <CiSearch />
              </button>
            </form>

            <div className="flex items-center gap-x-5">
              {/* Theme Toggle Button */}
             

              {/* Account Dropdown */}
              <div
                onMouseEnter={() => setShowAccount(true)}
                onMouseLeave={() => setShowAccount(false)}
                className="relative flex items-center gap cursor-pointer pb-8 -mb-8"
              >
                <FaUser />
                <FaCaretDown />

                {showAccount && (
                  <div className="absolute top-full right-0 w-50 z-50 shadow-md">
                    {user ? (
                      <>
                        <Link
                          to={"/myaccount"}
                          onClick={() => setShowAccount(false)}
                          className="h-12.5 flex items-center justify-center bg-[#262626] text-white text-[16px] font-bold"
                        >
                          My Account
                        </Link>

                        <button
                          type="button"
                          onClick={logout}
                          className="h-12.5 w-full flex items-center justify-center bg-white text-[#262626] text-[16px] cursor-pointer hover:font-bold duration-300"
                        >
                          Log Out
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to={"/login"}
                          onClick={() => setShowAccount(false)}
                          className="h-12.5 flex items-center justify-center bg-[#262626] text-white text-[16px] font-bold"
                        >
                          Login
                        </Link>

                        <Link
                          to={"/signup"}
                          onClick={() => setShowAccount(false)}
                          className="h-12.5 flex items-center justify-center bg-white text-[#262626] text-[16px] hover:font-bold duration-300"
                        >
                          Sign Up
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <div
                onMouseEnter={() => openCart()}
                onMouseLeave={() => closeCart()}
                className="relative cursor-pointer pb-8 -mb-8"
              >
                <FaShoppingCart />
                {isCartOpen && <CartPopup onClose={closeCart} />}
              </div>
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;
