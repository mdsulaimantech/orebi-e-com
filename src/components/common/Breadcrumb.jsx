import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa6";

const Breadcrumb = ({ title, path }) => {
  return (
    <div className="pt-24 pb-20">
      <h1 className="text-[49px] font-bold text-[#262626]">{title}</h1>
      <div className="flex items-center gap-x-2 mt-3 text-[12px] text-menuTextC">
        {path.map((item, index) => (
          <div key={index} className="flex items-center gap-x-2">
            {item.link ? (
              <Link to={item.link}>{item.name}</Link>
            ) : (
              <span>{item.name}</span>
            )}
            {index < path.length - 1 && <FaAngleRight />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Breadcrumb;
