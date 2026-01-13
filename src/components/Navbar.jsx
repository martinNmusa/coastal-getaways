import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#F5EEDC] shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-[#2F5233] font-bold text-2xl">
          coastalGetaways 
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-[#3A6EA5] font-medium">
          <Link className="hover:text-[#8B5E3C] transition" to="/">Home</Link>
          <Link className="hover:text-[#8B5E3C] transition" to="/packages">Packages</Link>
          <Link className="hover:text-[#8B5E3C] transition" to="/about">About Us</Link>
          <Link className="hover:text-[#8B5E3C] transition" to="/contact">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-[#2F5233]" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#F5EEDC] shadow-inner">
          <ul className="flex flex-col space-y-4 py-4 px-6 text-[#3A6EA5] font-medium">
            <Link onClick={() => setIsOpen(false)} className="hover:text-[#8B5E3C]" to="/">Home</Link>
            <Link onClick={() => setIsOpen(false)} className="hover:text-[#8B5E3C]" to="/packages">Packages</Link>
            <Link onClick={() => setIsOpen(false)} className="hover:text-[#8B5E3C]" to="/about">About</Link>
            <Link onClick={() => setIsOpen(false)} className="hover:text-[#8B5E3C]" to="/contact">Contact</Link>
          </ul>
        </div>
      )}
    </nav>
  );
}
