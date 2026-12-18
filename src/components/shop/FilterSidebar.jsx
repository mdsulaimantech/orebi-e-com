import { FaCaretUp, FaPlus } from "react-icons/fa";

const categories = [
  { name: "Category 1", hasSub: true },
  { name: "Category 2" },
  { name: "Category 3", hasSub: true },
  { name: "Category 4" },
  { name: "Category 5" },
];

const colors = [
  { name: "Color 1", hex: "#000000" },
  { name: "Color 2", hex: "#F28B82" },
  { name: "Color 3", hex: "#8BC34A" },
  { name: "Color 4", hex: "#9E9E9E" },
  { name: "Color 5", hex: "#1B6B4A" },
];

const brands = ["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5"];

const prices = [
  "$0.00 - $9.99",
  "$10.00 - $19.99",
  "$20.00 - $29.99",
  "$30.00 - $39.99",
  "$40.00 - $69.99",
];

const FilterTitle = ({ title, showCaret = false }) => {
  return (
    <div className="flex justify-between items-center pb-5 text-[16px] font-bold text-[#262626]">
      <h3>{title}</h3>
      {showCaret && <FaCaretUp />}
    </div>
  );
};

const FilterSidebar = () => {
  return (
    <div className="w-full">
      <div className="pb-10">
        <FilterTitle title="Shop by Category" />
        <ul>
          {categories.map((item) => (
            <li
              key={item.name}
              className="flex justify-between items-center py-4 border-b border-[#E5E5E5] text-[14px] text-menuTextC cursor-pointer hover:text-black duration-300"
            >
              {item.name}
              {item.hasSub && <FaPlus className="text-[10px]" />}
            </li>
          ))}
        </ul>
      </div>

      <div className="pb-10">
        <FilterTitle title="Shop by Color" showCaret />
        <ul>
          {colors.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-x-3 py-4 border-b border-[#E5E5E5] text-[14px] text-menuTextC cursor-pointer hover:text-black duration-300"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: item.hex }}
              />
              {item.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="pb-10">
        <FilterTitle title="Shop by Brand" showCaret />
        <ul>
          {brands.map((item) => (
            <li
              key={item}
              className="py-4 border-b border-[#E5E5E5] text-[14px] text-menuTextC cursor-pointer hover:text-black duration-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <FilterTitle title="Shop by Price" showCaret />
        <ul>
          {prices.map((item) => (
            <li
              key={item}
              className="py-4 border-b border-[#E5E5E5] text-[14px] text-menuTextC cursor-pointer hover:text-black duration-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FilterSidebar;
