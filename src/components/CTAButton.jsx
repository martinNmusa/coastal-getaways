import React from "react";

export default function CTAButton() {
  const whatsappNumber = "+254740237965";
//   const encodedMessage = encodeURIComponent(message);

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-[#3A6EA5] text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-[#2F5233] transition-colors duration-300 text-center"
    >
      Book Now
    </a>
  );
}
