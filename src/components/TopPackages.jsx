import React from "react";
import { packages } from "../data/packages";
import CTAButton from "./CTAButton";

export default function TopPackages() {
  return (
    <section className="py-16 bg-[#F5EEDC]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#2F5233] text-center mb-8">
          Explore Our Top Packages
        </h2>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#2F5233] mb-2">{pkg.title}</h3>
                  <p className="text-[#3A6EA5] mb-2">{pkg.location}</p>
                  <p className="text-green-700 font-bold mb-4">{pkg.price}</p>
                  <p className="text-gray-700 text-sm">{pkg.description}</p>
                </div>
                <div className="mt-4">
                  <CTAButton message={pkg.whatsappMessage} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
