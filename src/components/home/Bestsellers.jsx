import Container from "../common/Container";
import ProductCard from "../common/ProductCard";
import useCart from "../../hooks/useCart";

import best1 from "../../assets/Decorative Ceramic Vase.png";
import best2 from "../../assets/Grey Laptop Backpack.png";
import best3 from "../../assets/Marble Mortar and Pestle.png";
import best4 from "../../assets/Black Travel Backpack.png";

const products = [
  {
    id: 1,
    src: best1,
    name: "Decorative Ceramic Vase",
    price: 64,
    color: "Black",
    badge: "New",
  },
  {
    id: 2,
    src: best2,
    name: "Grey Laptop Backpack",
    price: 69,
    color: "Black",
    badge: "New",
  },
  {
    id: 3,
    src: best3,
    name: "Marble Mortar and Pestle",
    price: 52,
    color: "Phone/Iphone",
    badge: "New",
  },
  {
    id: 4,
    src: best4,
    name: "Black Travel Backpack",
    price: 25,
    color: "Black",
    badge: "New",
  },
];

const Bestsellers = () => {
  const { addToCart } = useCart();

  return (
    <div className="pb-10 md:pb-16">
      <Container>
        <h2 className="text-3xl md:text-[39px] font-bold text-[#262626] mb-8 md:mb-12">
          Our Bestsellers
        </h2>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              src={item.src}
              name={item.name}
              price={item.price}
              color={item.color}
              badge={item.badge}
              onAddToCart={() =>
                addToCart(
                  {
                    _id: `best-${item.id}`,
                    name: item.name,
                    price: item.price,
                    image: item.src,
                    color: item.color,
                  },
                  1,
                )
              }
            />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Bestsellers;
