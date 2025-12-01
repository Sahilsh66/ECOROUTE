import React from 'react';
import { config } from '../config/env.js';

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

const RouteDetails = ({ selectedRoute, allRoutes }) => {
  if (!selectedRoute) {
    return (
      <div className="text-center text-gray-500 mt-10">
        Select a route to see detailed information!
      </div>
    );
  }

  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes} minutes`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const getEcoBadge = (score) => {
    if (score >= 80) return { text: 'Excellent', color: 'bg-green-100 text-green-800' };
    if (score >= 60) return { text: 'Good', color: 'bg-yellow-100 text-yellow-800' };
    if (score >= 40) return { text: 'Fair', color: 'bg-orange-100 text-orange-800' };
    return { text: 'Poor', color: 'bg-red-100 text-red-800' };
  };

  const ecoBadge = getEcoBadge(selectedRoute.ecoScore);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Route Details</h2>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${ecoBadge.color}`}>
          {ecoBadge.text} Eco Score
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Primary Route Info */}
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Journey Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Route ID:</span>
                <span className="font-medium">{selectedRoute.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Transport Mode:</span>
                <span className="font-medium capitalize">{selectedRoute.vehicle || selectedRoute.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Distance:</span>
                <span className="font-medium">{selectedRoute.distance} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">{formatDuration(selectedRoute.duration)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average Speed:</span>
                <span className="font-medium">
                  {selectedRoute.duration > 0 ? ((selectedRoute.distance / selectedRoute.duration) * 60).toFixed(1) : 'N/A'} km/h
                </span>
              </div>
            </div>
          </div>

          {/* Environmental Impact */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-3">Environmental Impact</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-green-700">Eco Score:</span>
                <span className="font-medium text-green-800">{selectedRoute.ecoScore}/100</span>
              </div>
              {selectedRoute.type === 'driving' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-green-700">Fuel Consumption:</span>
                    <span className="font-medium text-green-800">{selectedRoute.fuelConsumption} L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-green-700">CO₂ Emissions:</span>
                    <span className="font-medium text-green-800">{selectedRoute.co2Emission} kg</span>
                  </div>
                </>
              )}
              {selectedRoute.type === 'cycling' && (
                <div className="text-green-700 text-sm">
                  🚴 Zero emissions - Great for the environment!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Route Comparison */}
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">Route Comparison</h3>
            <div className="space-y-2">
              {allRoutes.map((route) => (
                <div 
                  key={route.id}
                  className={`p-2 rounded border ${
                    route.id === selectedRoute.id 
                      ? 'border-blue-500 bg-blue-100' 
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Route {route.id}</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      route.id === selectedRoute.id 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-200 text-gray-700'
                    }`}>
                      {route.id === selectedRoute.id ? 'Selected' : route.type}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>{route.distance} km</span>
                    <span>{route.duration} min</span>
                    <span className={route.ecoScore >= 80 ? 'text-green-600' : 'text-gray-600'}>
                      {route.ecoScore}/100
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Analysis */}
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-800 mb-3">Cost Analysis</h3>
            <div className="space-y-2">
              {selectedRoute.type === 'driving' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Fuel Cost:</span>
                    <span className="font-medium text-purple-800">
                      {currencyFormatter.format(selectedRoute.fuelConsumption * config.FUEL_PRICE_PER_LITER)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Carbon Cost:</span>
                    <span className="font-medium text-purple-800">
                      {currencyFormatter.format(selectedRoute.co2Emission * config.CARBON_TAX_PER_KG)}
                    </span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-purple-800">Total Cost:</span>
                      <span className="text-purple-800">
                        {currencyFormatter.format(
                          (selectedRoute.fuelConsumption * config.FUEL_PRICE_PER_LITER) +
                          (selectedRoute.co2Emission * config.CARBON_TAX_PER_KG)
                        )}
                      </span>
                    </div>
                  </div>
                </>
              )}
              {selectedRoute.type === 'cycling' && (
                <div className="text-purple-700 text-sm">
                  🚴 Free transportation - No fuel or carbon costs!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Route Steps */}
      {selectedRoute.steps && selectedRoute.steps.length > 0 && (
        <div className="mt-6 bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Turn-by-Turn Directions</h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {selectedRoute.steps.slice(0, 10).map((step, index) => (
              <div key={index} className="flex items-start space-x-3 text-sm">
                <span className="text-gray-500 font-mono">{index + 1}.</span>
                <span className="text-gray-700">{step.maneuver.instruction}</span>
                <span className="text-gray-500">
                  ({Math.round(step.distance)}m)
                </span>
              </div>
            ))}
            {selectedRoute.steps.length > 10 && (
              <div className="text-gray-500 text-sm italic">
                ... and {selectedRoute.steps.length - 10} more steps
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteDetails; 