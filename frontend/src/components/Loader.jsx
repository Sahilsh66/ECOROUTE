import React from "react";

const Loader = ({ message = "Generating your eco-route..." }) => {
  return (
    <div className="w-full min-h-[60vh] flex flex-col justify-center items-center bg-gradient-to-br from-green-100 via-green-50 to-white py-16">
      <div className="flex flex-col items-center space-y-8">
        {/* Animated eco car with leaves */}
        <div className="relative flex justify-center items-center">
          {/* Car body */}
          <div className="w-24 h-12 bg-green-500 rounded-2xl shadow-lg flex items-end justify-center relative z-10">
            {/* Windows */}
            <div className="absolute left-4 top-2 w-6 h-5 bg-white rounded-t-md"></div>
            <div className="absolute left-12 top-2 w-6 h-5 bg-white rounded-t-md"></div>
            {/* Wheels */}
            <div className="absolute left-3 -bottom-3 w-6 h-6 bg-gray-700 rounded-full border-2 border-gray-300 animate-bounce [animation-delay:0.1s]"></div>
            <div className="absolute right-3 -bottom-3 w-6 h-6 bg-gray-700 rounded-full border-2 border-gray-300 animate-bounce"></div>
          </div>
          {/* Animated leaves */}
          <div className="absolute -left-8 -top-4 animate-leaf1">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <ellipse cx="16" cy="16" rx="10" ry="18" fill="#4ade80" opacity="0.7"/>
            </svg>
          </div>
          <div className="absolute -right-8 -top-6 animate-leaf2">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <ellipse cx="14" cy="14" rx="7" ry="13" fill="#22c55e" opacity="0.6"/>
            </svg>
          </div>
          {/* Animated wind lines */}
          <div className="absolute -left-12 top-8 animate-wind1">
            <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
              <path d="M2 6 Q10 2, 20 6 T38 6" stroke="#a7f3d0" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <div className="absolute -right-12 top-10 animate-wind2">
            <svg width="32" height="8" viewBox="0 0 32 8" fill="none">
              <path d="M2 4 Q8 0, 16 4 T30 4" stroke="#bbf7d0" strokeWidth="1.5" fill="none" />
            </svg>
          </div>
        </div>
        {/* Loader spinner */}
        <div className="relative flex justify-center items-center">
          <div className="w-16 h-16 border-4 border-green-400 border-t-transparent border-b-transparent rounded-full animate-spin"></div>
          <span className="absolute text-2xl">🌱</span>
        </div>
        {/* Message */}
        <p className="text-green-700 text-lg font-semibold animate-pulse text-center px-4">
          {message}
        </p>
        <p className="text-gray-500 text-sm text-center">
          Please wait while we find the most eco-friendly route for you...
        </p>
      </div>
      {/* Custom keyframes for leaves and wind */}
      <style>
        {`
          @keyframes leaf1 {
            0% { transform: translateY(0) rotate(-10deg) scale(1);}
            50% { transform: translateY(-10px) rotate(10deg) scale(1.1);}
            100% { transform: translateY(0) rotate(-10deg) scale(1);}
          }
          @keyframes leaf2 {
            0% { transform: translateY(0) rotate(8deg) scale(1);}
            50% { transform: translateY(-8px) rotate(-8deg) scale(1.08);}
            100% { transform: translateY(0) rotate(8deg) scale(1);}
          }
          @keyframes wind1 {
            0% { opacity: 0; transform: translateX(-10px);}
            30% { opacity: 1; }
            70% { opacity: 1; }
            100% { opacity: 0; transform: translateX(10px);}
          }
          @keyframes wind2 {
            0% { opacity: 0; transform: translateX(10px);}
            30% { opacity: 1; }
            70% { opacity: 1; }
            100% { opacity: 0; transform: translateX(-10px);}
          }
          .animate-leaf1 {
            animation: leaf1 2.2s ease-in-out infinite;
          }
          .animate-leaf2 {
            animation: leaf2 2.5s ease-in-out infinite;
          }
          .animate-wind1 {
            animation: wind1 2.8s linear infinite;
          }
          .animate-wind2 {
            animation: wind2 2.8s linear infinite;
            animation-delay: 1.2s;
          }
        `}
      </style>
    </div>
  );
};

export default Loader;
