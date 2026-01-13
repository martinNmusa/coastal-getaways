import React from "react";
import CTAButton from "./CTAButton";

export default function Hero() {
  return (
    <section className="relative h-screen bg-[url('/images/hero.jpg')] bg-cover bg-center">
      
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-linear-to-b from-[#F5EEDC]/80 via-[#F5EEDC]/50 to-[#F5EEDC]/80"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F5233] mb-4 drop-shadow-lg">
          Discover Kenya’s Best Getaways
        </h1>
        <p className="text-[#3A6EA5] text-lg sm:text-xl md:text-2xl mb-6 drop-shadow-md">
          Hotels, Lodges & Ocean Experiences Curated Just for You
        </p>

        {/* Call-to-Action Button */}
        <CTAButton message="Hello! I'm interested in planning a Kenyan getaway!" />
      </div>
    </section>
  );
}
