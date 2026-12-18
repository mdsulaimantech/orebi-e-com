import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import { Link } from "react-router-dom";
import clockImage from "../../assets/Minimalist Digital Alarm Clock.png";
import basketImage from "../../assets/about.png";

const ctaItems = [
  { id: "brands", image: clockImage, label: "Our Brands", to: "/shop" },
  { id: "stores", image: basketImage, label: "Our Stores", to: "/shop" },
];

const columns = [
  {
    id: "vision",
    title: "Our Vision",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: "story",
    title: "Our Story",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.",
  },
  {
    id: "brands",
    title: "Our Brands",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.",
  },
];

const About = () => {
  return (
    <Container>
      <Breadcrumb
        title="About"
        path={[{ name: "Home", link: "/" }, { name: "About" }]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
        {ctaItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center bg-[#F5F5F3] p-10"
          >
            <img
              src={item.image}
              alt={item.label}
              className="w-full h-87.5 object-contain"
            />
            <Link
              to={item.to}
              className="mt-8 w-50 py-4 bg-[#262626] text-center text-[12px] font-bold text-white hover:bg-black duration-300"
            >
              {item.label}
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-20 text-[24px] md:text-[28px] leading-relaxed text-[#262626]">
        Orebi is one of the world's leading ecommerce brands and is
        internationally recognized for celebrating the essence of classic
        Worldwide cool looking style.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12 mt-20 pb-24">
        {columns.map((column) => (
          <div key={column.id}>
            <h3 className="text-[18px] font-bold text-[#262626]">
              {column.title}
            </h3>
            <p className="mt-4 text-[13px] leading-6 text-menuTextC">
              {column.text}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default About;
