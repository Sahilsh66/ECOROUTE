import React from "react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ["Home", "Features", "About", "Contact"];

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-green-600 tracking-wide">EcoRoute</div>

        <nav className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <a
              key={item}
              href="/"
              className="text-gray-700 hover:text-green-600 transition font-medium"
            >
              {item}
            </a>
          ))}
          <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition">
            Get Started
          </button>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-700 hover:text-green-600 transition"
              >
                {item}
              </a>
            ))}
            <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition w-full">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
