import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
      <div className="text-center">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-8 animate-float">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <span className="text-white font-semibold">Trusted by 50,000+ families</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
          Money Magic
          <br />
          <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
            For Kids
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
          Teaching financial responsibility has never been this fun! Safe payments, smart savings, and awesome rewards.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button 
            onClick={onGetStarted}
            className="group bg-white text-purple-600 px-10 py-5 rounded-full font-black text-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition flex items-center space-x-2"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition" />
          </button>
          <button className="bg-white/20 backdrop-blur-sm text-white px-10 py-5 rounded-full font-bold text-xl border-2 border-white hover:bg-white/30 transition">
            Watch Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;