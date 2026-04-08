"use client";
import { useState } from "react";
import { ShoppingCart, Search, User, Menu, X } from "lucide-react";

const navLinks = [
  "Cakes",
  "Theme Cakes",
  "Desserts",
  "Birthday",
  "Hampers",
  "Anniversary",
  "Occasions",
  "Occasions",
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar: logo, search, login, cart */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-14 gap-4">
          {/* Logo */}
          <a
            href="/"
            className="text-2xl font-bold text-[#8B1932] shrink-0"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Dakingo
          </a>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full border border-gray-200 rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-[#8B1932] bg-gray-50"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-1.5 text-gray-600 hover:text-[#8B1932] transition-colors">
              <User className="w-4 h-4" />
              <span className="text-xs font-medium">Login/Signup</span>
            </button>
            <button className="relative text-gray-600 hover:text-[#8B1932] transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button
              className="lg:hidden text-gray-600 hover:text-[#8B1932]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom nav bar with links */}
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="hidden lg:flex items-center gap-7 h-10">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href="#"
                className="text-sm text-gray-700 hover:text-[#8B1932] font-medium whitespace-nowrap transition-colors"
              >
                {link}
              </a>
            ))}
            <div className="ml-auto">
              <a
                href="#"
                className="bg-[#8B1932] text-white text-sm font-bold px-5 py-1.5 rounded hover:bg-[#721528] transition-colors"
              >
                ORDER NOW
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-white px-4 py-4 border-t border-gray-100 shadow-lg">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="w-full border border-gray-200 rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href="#"
                className="text-sm text-gray-700 py-2.5 px-2 hover:text-[#8B1932] font-medium border-b border-gray-50"
              >
                {link}
              </a>
            ))}
            <a
              href="#"
              className="mt-3 bg-[#8B1932] text-white text-sm font-bold px-4 py-2.5 rounded text-center"
            >
              ORDER NOW
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
