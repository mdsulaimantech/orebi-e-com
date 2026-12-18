import Container from "../common/Container";
import useCart from "../../hooks/useCart";
import ad1 from "../../assets/ad-1.jpg";
import ad2 from "../../assets/ad-2.png";
import ad3 from "../../assets/ad-3.jpg";

// Placeholder products: replace with the real product details later
// Placeholder products: replace with the real product details later
const offers = [
  {
    _id: "offer-phones",
    name: "Pendant Lamp Set",
    price: 30,
    image: ad1,
    color: "Black",
  },
  {
    _id: "offer-electronics",
    name: "Wall Clock",
    price: 70,
    image: ad2,
    color: "Grey",
  },
  {
    _id: "offer-furniture",
    name: "Glass Table Lamp",
    price: 50,
    image: ad3,
    color: "Clear",
  },
];
const OfferGrid = () => {
  const { addToCart } = useCart();

  return (
    <div className="py-10 md:py-16">
      <Container className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:grid-rows-2">
        <div
          onClick={() => addToCart(offers[0], 1)}
          className="block lg:row-span-2 cursor-pointer"
        >
          <img
            src={offers[0].image}
            alt="Phones Sale"
            className="h-full w-full object-cover"
          />
        </div>
        <div
          onClick={() => addToCart(offers[1], 1)}
          className="block cursor-pointer"
        >
          <img
            src={offers[1].image}
            alt="Electronics Sale"
            className="h-full w-full object-cover"
          />
        </div>
        <div
          onClick={() => addToCart(offers[2], 1)}
          className="block cursor-pointer"
        >
          <img
            src={offers[2].image}
            alt="Furniture Offer"
            className="h-full w-full object-cover"
          />
        </div>
      </Container>
    </div>
  );
};

export default OfferGrid;
