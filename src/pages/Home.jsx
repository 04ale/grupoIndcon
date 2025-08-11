import React, { useRef } from "react";
import Header from "../components/Header";
import AboutUs from "../components/AboutUs";
import OurCompanies from "../components/OurCompanies";
import IndconGroup from "../components/IndconGroup";
import Description from "../components/Description";
import OurSegments from "../components/OurSegments";
import Strategy from "../components/Strategy";
import Footer from "../components/Footer";

function Home() {
  const aboutRef = useRef(null);
  const companiesRef = useRef(null);
  const segmentsRef = useRef(null);
  const homeRef = useRef(null);

  const handleScroll = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Header
        onScroll={handleScroll}
        refs={{ aboutRef, companiesRef, segmentsRef, homeRef }}
      />
      <IndconGroup
        ref={homeRef}
        onScroll={handleScroll}
        refs={{ aboutRef, companiesRef, segmentsRef }}
      />
      <div className="">
        <Description />
      </div>
      <div className="section-scroll-margin" ref={aboutRef}>
        <AboutUs />
      </div>
      <div className="mt-14 section-scroll-margin" ref={companiesRef}>
        <OurCompanies />
      </div>
      <div className="mt-7 section-scroll-margin" ref={segmentsRef}>
        <OurSegments />
      </div>
      <div className="mt-14">
        <Strategy />
      </div>
      <div className="mt-20">
        <Footer
          onScroll={handleScroll}
          refs={{ aboutRef, companiesRef, segmentsRef }}
        />
      </div>
    </>
  );
}

export default Home;
