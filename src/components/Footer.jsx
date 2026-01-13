import React from "react";
import { FaInstagram, FaWhatsapp, FaPhone, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className= "bg-[#F5EEDC] text-[#2F5233] py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        
        {/* Logo & Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold mb-2">coastalGetaways</h2>
          <p className="text-[#3A6EA5]">Explore Kenya with ease, comfort & serenity.</p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h3 className="font-semibold mb-2">Our Contacts</h3>
          <div className="flex items-center gap-2">
            <FaPhone className="text-green-700" />
            <a href="tel:+254740237965" className="hover:text-[#3A6EA5] transition">+254740237965</a>
          </div>
          <div className="flex items-center gap-2">
            <FaWhatsapp className="text-green-700" />
            <a
              href="https://wa.me/254740237965"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#3A6EA5] transition"
            >
              WhatsApp Us
            </a>
          </div>
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-[#3A6EA5]" />
            <a href="mailto:info@coastalgetaways.com" className="hover:text-[#3A6EA5] transition">info@coastalgetaways.com</a>
          </div>
          <div className="flex items-center gap-2">
            <FaInstagram className="text-pink-500" />
            <a href="https://instagram.com/coastalgetaways" target="_blank" rel="noopener noreferrer" className="hover:text-[#3A6EA5] transition">
              @coastalgetaways
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 border-t border-[#3A6EA5]/30 pt-4 text-center text-sm text-[#3A6EA5]">
        &copy; {new Date().getFullYear()} coastalGetaways. All Rights Reserved.
      </div>
    </footer>
  );
}
