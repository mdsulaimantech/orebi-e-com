import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import ProductCard from "../common/ProductCard";
import FilterSidebar from "../shop/FilterSidebar";
import Pagination from "../shop/Pagination";
import useCart from "../../hooks/useCart";
import { useSearchParams } from "react-router-dom";

import shopImage1 from "../../assets/Minimalist Digital Alarm Clock.png";
import shopImage2 from "../../assets/Smart Fitness Tracker.png";
import shopImage3 from "../../assets/Woven Storage Baskets.png";
import shopImage4 from "../../assets/Totoro Plush Toy.png";
import shopImage5 from "../../assets/Decorative Ceramic Vase.png";
import shopImage6 from "../../assets/Grey Laptop Backpack.png";
import shopImage7 from "../../assets/Marble Mortar and Pestle.png";
import shopImage8 from "../../assets/Black Travel Backpack.png";
import shopImage9 from "../../assets/White Snapback Baseball Cap.png";
import shopImage10 from "../../assets/Round Wooden Coffee Table.png";
import shopImage11 from "../../assets/Over-Ear Wireless Headphones.png";
import shopImage12 from "../../assets/Black Frame Sunglasses.png";

const products = [
  {
    id: 1,
    src: shopImage1,
    name: "Minimalist Digital Alarm Clock",
    price: 60,
    color: "Black",
    badge: "New",
  },
  {
    id: 2,
    src: shopImage2,
    name: "Smart Fitness Tracker",
    price: 54,
    color: "Black",
    badge: "-10%",
  },
  {
    id: 3,
    src: shopImage3,
    name: "Woven Storage Baskets",
    price: 50,
    color: "Black",
  },
  {
    id: 4,
    src: shopImage4,
    name: "Totoro Plush Toy",
    price: 44,
    color: "Black",
  },
  {
    id: 5,
    src: shopImage5,
    name: "Decorative Ceramic Vase",
    price: 64,
    color: "Black",
    badge: "New",
  },
  {
    id: 6,
    src: shopImage6,
    name: "Grey Laptop Backpack",
    price: 69,
    color: "Black",
  },
  {
    id: 7,
    src: shopImage7,
    name: "Marble Mortar and Pestle",
    price: 52,
    color: "Phone/Iphone",
    badge: "-10%",
  },
  {
    id: 8,
    src: shopImage8,
    name: "Black Travel Backpack",
    price: 25,
    color: "Black",
    badge: "-15%",
  },
  {
    id: 9,
    src: shopImage9,
    name: "White Snapback Baseball Cap",
    price: 74,
    color: "Black",
    badge: "-10%",
  },
  {
    id: 10,
    src: shopImage10,
    name: "Round Wooden Coffee Table",
    price: 24,
    color: "Black",
  },
  {
    id: 11,
    src: shopImage11,
    name: "Over-Ear Wireless Headphones",
    price: 47,
    color: "Black",
  },
  {
    id: 12,
    src: shopImage12,
    name: "Black Frame Sunglasses",
    price: 20,
    color: "Black",
  },
];

const Shop = () => {
  const { addToCart } = useCart();

  const [searchParams] = useSearchParams();

  const searchQuery = (searchParams.get("search") || "").trim().toLowerCase();

  const visibleProducts = searchQuery
    ? products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery),
      )
    : products;

  return (
    <Container>
      <Breadcrumb
        title="Products"
        path={[{ name: "Home", link: "/" }, { name: "Products" }]}
      />

      <div className="flex flex-col lg:flex-row gap-x-12 pb-24">
        <aside className="w-full lg:w-67.5 shrink-0">
          <FilterSidebar />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap justify-end items-center gap-x-8 gap-y-4 mb-8 text-[14px] text-menuTextC">
            <label className="flex items-center gap-x-2">
              Sort by:
              <select className="border border-[#E5E5E5] bg-white px-3 py-2 text-[#262626] outline-none">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </label>

            <label className="flex items-center gap-x-2">
              Show:
              <select className="border border-[#E5E5E5] bg-white px-3 py-2 text-[#262626] outline-none">
                <option>36</option>
                <option>24</option>
                <option>12</option>
              </select>
            </label>
          </div>

          {visibleProducts.length === 0 ? (
            <p className="text-[16px] text-menuTextC mb-10">
              No products found for "{searchParams.get("search")}".
            </p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={`shop-${product.id}`}
                  src={product.src}
                  name={product.name}
                  price={product.price}
                  color={product.color}
                  badge={product.badge}
                  onAddToCart={() =>
                    addToCart(
                      {
                        _id: `shop-${product.id}`,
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
          )}

          <div className="mt-16">
            <Pagination />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Shop;
