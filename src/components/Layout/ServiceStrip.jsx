import React from "react";
import { FaTruck, FaUndo } from "react-icons/fa";
import Container from "../common/Container";

const ServiceStrip = () => {
  return (
    <div className="bg-white py-4">
      <Container className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="font-bold text-base text-[#262626]">2</span>
          <p className="text-sm text-[#6D6D6D]">Two years warranty</p>
        </div>
        <div className="flex items-center gap-3">
          <FaTruck className="text-base text-[#262626]" />
          <p className="text-sm text-[#6D6D6D]">Free shipping</p>
        </div>
        <div className="flex items-center gap-3">
          <FaUndo className="text-base text-[#262626]" />
          <p className="text-sm text-[#6D6D6D]">Return policy in 30 days</p>
        </div>
      </Container>
    </div>
  );
};

export default ServiceStrip;
