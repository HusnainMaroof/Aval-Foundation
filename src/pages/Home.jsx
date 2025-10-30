import HeroSection from "@/components/HeroSection";
import NavBar from "@/components/NavBar";
import WhyUs from "@/components/WhyUs";
import React from "react";
import AboutUsSection from "@/components/AboutUsSection";
import KidsActivites from "@/components/KidsActivites";

const Home = () => {
  return (
    <div className="">
      <NavBar />
      <HeroSection />
      <WhyUs />
      <AboutUsSection />
      <KidsActivites />
    </div>
  );
};

export default Home;
