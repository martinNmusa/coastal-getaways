import Hero from "../components/Hero.jsx";
import TopPackages from "../components/TopPackages.jsx";
import About from "./About";
import React from "react";

export default function Home() {
  return (
    <>
      <Hero />
      <TopPackages />
      <About />
    </>
  );
}
