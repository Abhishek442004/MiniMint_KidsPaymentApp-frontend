import React, { useState } from 'react';
import { Wallet, Menu, X } from 'lucide-react';

const Navbar = ({ onGetStarted }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative z-10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-white p-2 rounded-xl shadow-lg transform hover:rotate-12 transition-transform">
            <Wallet className="w-8 h-8 text-purple-600" />
          </div>
          <span className="text-3xl font-black text-white">MiniMint</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-white font-semibold hover:text-yellow-200 transition">
            Features
          </a>
          <a href="#safety" className="text-white font-semibold hover:text-yellow-200 transition">
            Safety
          </a>
          <a href="#pricing" className="text-white font-semibold hover:text-yellow-200 transition">
            Pricing
          </a>
          <button 
            onClick={onGetStarted}
            className="bg-white text-purple-600 px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white"
        >
          {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl rounded-b-3xl p-6 space-y-4 mt-2">
          <a href="#features" className="block text-purple-600 font-semibold text-lg">
            Features
          </a>
          <a href="#safety" className="block text-purple-600 font-semibold text-lg">
            Safety
          </a>
          <a href="#pricing" className="block text-purple-600 font-semibold text-lg">
            Pricing
          </a>
          <button 
            onClick={onGetStarted}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-full font-bold"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;