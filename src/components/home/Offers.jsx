import React from "react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import watchAd from "../../assets/watch-ad.png";

const Offers = () => {
  return (
    <div className="pb-2 md:pb-5">
      <Container>
        <Link to="/shop" className="block">
          <img
            src={watchAd}
            alt="Phone of the year"
            className="w-full h-auto"
          />
        </Link>
      </Container>
    </div>
  );
};

export default Offers;
