import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import Container from "../common/Container";
import Image from "../common/Image";
import logo from "/src/assets/logo.png";
import { CATEGORY_LIST, FOOTER_HELP_LIST } from "../../constants/menu-list";

const Footer = () => {
  return (
    <div className="bg-[#F5F5F3] pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[10rem_11rem_14rem_1fr_auto]">
          <div>
            <h4 className="text-[14px] font-bold text-[#262626]">MENU</h4>
            <ul className="mt-5 flex flex-col gap-y-2 text-[13px] text-menuTextC">
              <li>
                <Link to={"/"} className="hover:text-black duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to={"/shop"} className="hover:text-black duration-300">
                  Shop
                </Link>
              </li>
              <li>
                <Link to={"/about"} className="hover:text-black duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link to={"/contact"} className="hover:text-black duration-300">
                  Contact
                </Link>
              </li>
              <li>Journal</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[14px] font-bold text-[#262626]">SHOP</h4>
            <ul className="mt-5 flex flex-col gap-y-2 text-[13px] text-menuTextC">
              {CATEGORY_LIST.slice(0, 5).map((item, index) => (
                <li key={index}>
                  <Link to={"/shop"} className="hover:text-black duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[14px] font-bold text-[#262626]">HELP</h4>
            <ul className="mt-5 flex flex-col gap-y-2 text-[13px] text-menuTextC">
              {FOOTER_HELP_LIST.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1 text-[13px]">
            <p className="font-bold text-[#262626]">(052) 611-5711</p>
            <p className="font-bold text-[#262626] mt-1">company@domain.com</p>
            <p className="text-menuTextC mt-4">
              575 Crescent Ave. Quakertown, PA 18951
            </p>
          </div>
          <div className="col-span-2 md:col-span-1 lg:justify-self-end">
            <Image src={logo} alt="OREBI" className="w-36" />
          </div>
        </div>
        <div className="flex flex-col gap-y-4 mt-12 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-x-4 text-[#262626]">
            <FaFacebookF />
            <FaLinkedinIn />
            <FaInstagram />
          </div>
          <p className="text-[12px] text-menuTextC">
            {new Date().getFullYear()} Orebi Minimal eCommerce
          </p>
        </div>
      </Container>
    </div>
  );
};

export default Footer;
