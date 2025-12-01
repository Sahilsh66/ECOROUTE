import React from "react";

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const RouteResults = ({ routeData }) => {
  if (!routeData) {
    return (
      <div className="text-center text-gray-500 mt-10">
        Enter your route to see optimized results!
      </div>
    );
  }

  return (
    <section className="w-full py-12 px-4 bg-gray-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Optimized Route Summary
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Route Info Card */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-green-600 mb-2">
              Route Details
            </h3>
            <p><strong>Distance:</strong> {routeData.distance} km</p>
            <p><strong>ETA:</strong> {routeData.duration} mins</p>
            <p><strong>Fuel Saved:</strong> {routeData.fuelSaved} L</p>
            <p><strong>CO₂ Reduced:</strong> {routeData.co2Saved} kg</p>
            <p><strong>Total Cost:</strong> {currencyFormatter.format(Number(routeData.totalCost || 0))}</p>
            <p><strong>Average Speed:</strong> {routeData.averageSpeed} km/h</p>
            <p><strong>Fuel Efficiency:</strong> {routeData.fuelEfficiency} km/L</p>

          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-xl h-64 md:h-full overflow-hidden shadow-md flex items-center justify-center text-gray-400">
            {/* Later replace with embedded map */}
            <span>🗺️ Map will be shown here</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RouteResults;
