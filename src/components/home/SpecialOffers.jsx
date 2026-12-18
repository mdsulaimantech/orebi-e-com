import Container from "../common/Container";
import ProductCard from "../common/ProductCard";
import useCart from "../../hooks/useCart";

import specialOffers1 from "../../assets/White Snapback Baseball Cap.png";
import specialOffers2 from "../../assets/Round Wooden Coffee Table.png";
import specialOffers3 from "../../assets/Over-Ear Wireless Headphones.png";
import specialOffers4 from "../../assets/Black Frame Sunglasses.png";

const products = [
  {
    id: 1,
    src: specialOffers1,
    name: "White Snapback Baseball Cap",
    price: 74,
    color: "Black",
    badge: "New",
  },
  {
    id: 2,
    src: specialOffers2,
    name: "Round Wooden Coffee Table",
    price: 24,
    color: "Black",
    badge: "New",
  },
  {
    id: 3,
    src: specialOffers3,
    name: "Over-Ear Wireless Headphones",
    price: 47,
    color: "Black",
    badge: "New",
  },
  {
    id: 4,
    src: specialOffers4,
    name: "Black Frame Sunglasses",
    price: 20,
    color: "Black",
    badge: "New",
  },
];

const SpecialOffers = () => {
  const { addToCart } = useCart();

  return (
    <Container className="mt-20 mb-20">
      <h2 className="text-[32px] font-bold text-[#262626] mb-10">
        Special Offers
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            src={product.src}
            name={product.name}
            price={product.price}
            color={product.color}
            badge={product.badge}
            onAddToCart={() =>
              addToCart(
                {
                  _id: `special-${product.id}`,
                  name: product.name,
                  price: product.price,
                  image: product.src,
                  color: product.color,
                },
                1,
              )
            }
          />
        ))}
      </div>
    </Container>
  );
};

export default SpecialOffers;
