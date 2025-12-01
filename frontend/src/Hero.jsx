import React from "react";

const Hero = () => {
  return (
    <section className="w-full bg-gradient-to-br from-green-50 to-green-100 pt-24 md:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text content */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-4">
            AI-Powered Navigation for Fuel-Efficient Routing
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            EcoRoute analyzes real-time traffic, terrain, and fuel metrics to suggest optimized paths—save time, money, and the planet.
          </p>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition shadow-lg">
            Get Started
          </button>
        </div>

        {/* Image / illustration */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/hero-map.svg"
            alt="EcoRoute map illustration"
            className="max-w-md w-full drop-shadow-xl"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
