import React from "react";
import HeroSection from "./HeroSection";
import EditorialMarquee from "./EditorialMarquee";
import PopularCollection from "./PopularCollection";
import EditorialLookbook from "./EditorialLookbook";
import TopProduct from "./TopProduct";
import LatestProduct from "./LatestProduct";
import TopBrand from "./TopBrand";
import LatestPost from "./LatestPost";

const HomeMain = () => {
  return (
    <div>
      <HeroSection />
      <EditorialMarquee />
      <PopularCollection />
      <EditorialLookbook />
      <TopProduct />
      <LatestProduct />
      <TopBrand />
      <LatestPost />
    </div>
  );
};

export default HomeMain;
