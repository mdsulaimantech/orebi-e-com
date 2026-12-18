import Banner from "../Layout/Banner";
import ServiceStrip from "../Layout/ServiceStrip";
import OfferGrid from "../Layout/OfferGrid";
import NewArrivals from "../home/NewArrivals";
import Bestsellers from "../home/Bestsellers";
import Offers from "../home/Offers";
import SpecialOffers from "../home/SpecialOffers";
const Home = () => {
  return (
    <>
      <Banner />
      <ServiceStrip />
      <OfferGrid />
      <NewArrivals />
      <Bestsellers />
      <Offers />
            <SpecialOffers />
    </>
  );
};

export default Home;
