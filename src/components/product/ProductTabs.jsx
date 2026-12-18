import { useState } from "react";
import Reviews from "./Reviews";

const ProductTabs = ({ description, reviews }) => {
  const [activeTab, setActiveTab] = useState("description");

  const tabClass = (tab) =>
    `pb-3 text-[16px] duration-300 ${
      activeTab === tab
        ? "font-bold text-[#262626] border-b-2 border-[#262626]"
        : "text-menuTextC"
    }`;

  return (
    <div className="pb-24">
      <div className="flex gap-x-10 border-b border-[#E5E5E5]">
        <button
          type="button"
          onClick={() => setActiveTab("description")}
          className={tabClass("description")}
        >
          Description
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={tabClass("reviews")}
        >
          Reviews ({reviews.length})
        </button>
      </div>

      <div className="pt-10">
        {activeTab === "description" && (
          <p className="text-[14px] text-menuTextC">{description}</p>
        )}
        {activeTab === "reviews" && <Reviews reviews={reviews} />}
      </div>
    </div>
  );
};

export default ProductTabs;
