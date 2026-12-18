import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "../common/Container";
import { CiSearch } from "react-icons/ci";

const Error = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <Container>
      <div className="flex flex-col items-start max-w-163 mx-auto py-24 md:py-32">
        <h1 className="text-[120px] md:text-[200px] leading-none font-bold text-[#262626]">
          404
        </h1>

        <p className="mt-6 text-[16px] leading-7 text-menuTextC">
          The page you were looking for couldn't be found. The page could be
          removed or you misspelled the word while searching for it. Maybe try a
          search?
        </p>

        <form
          onSubmit={handleSearch}
          className="relative w-full mt-10 border border-[#E5E5E5] bg-white"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search"
            className="w-full py-4 px-5 pr-14 text-[14px] outline-none placeholder:text-menuTextC"
          />
          <button
            type="submit"
            className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl cursor-pointer"
            aria-label="Search"
          >
            <CiSearch />
          </button>
        </form>

        <Link
          to="/"
          className="inline-flex items-center justify-center mt-10 px-12 py-4 bg-[#262626] text-white text-[12px] font-bold hover:bg-black duration-300"
        >
          Back to Home
        </Link>
      </div>
    </Container>
  );
};

export default Error;
