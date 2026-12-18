import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const pages = [1, 2, 3];

const Pagination = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-y-6 sm:justify-between sm:items-center text-[14px] text-menuTextC">
      <p>Products from 1 to 12 of 80</p>

      <div className="flex items-center gap-x-2">
        <button
          type="button"
          className="w-9 h-9 flex justify-center items-center border border-[#E5E5E5] hover:bg-[#262626] hover:text-white duration-300"
        >
          <FaAngleLeft />
        </button>

        {pages.map((page, index) => (
          <button
            key={page}
            type="button"
            className={`w-9 h-9 flex justify-center items-center border border-[#E5E5E5] duration-300 ${
              index === 0
                ? "bg-[#262626] text-white"
                : "hover:bg-[#262626] hover:text-white"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="w-9 h-9 flex justify-center items-center border border-[#E5E5E5] hover:bg-[#262626] hover:text-white duration-300"
        >
          <FaAngleRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
