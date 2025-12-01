import React, { useEffect, useState, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';
import { geocodePlace, getMultipleRoutes, selectBestRoute } from '../utils/api.js';

const EcoMap = ({ origin, destination, Travelmode, preference, onRoutesLoaded }) => {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [positions, setPositions] = useState({
    origin: null,
    destination: null,
  });
  const [loading, setLoading] = useState(false);
  const [aiSelection, setAiSelection] = useState(null);
  const [error, setError] = useState(null);

  // Memoize the callback to prevent infinite re-renders
  const handleRoutesLoaded = useCallback((routes, selected) => {
    if (onRoutesLoaded) {
      onRoutesLoaded(routes, selected);
    }
  }, [onRoutesLoaded]);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching routes for:', { origin, destination, Travelmode, preference });
        
        const originCoords = await geocodePlace(origin);
        const destCoords = await geocodePlace(destination);
        
        console.log('Coordinates:', { originCoords, destCoords });
        
        setPositions({ origin: originCoords, destination: destCoords });

        // Get multiple route alternatives using the improved API
        const routeAlternatives = await getMultipleRoutes([...originCoords], [...destCoords], {
          Travelmode: Travelmode,
          preference: preference
        });
        
        console.log('Route alternatives:', routeAlternatives);
        setRoutes(routeAlternatives);

        // Use OpenAI to select the best route
        if (routeAlternatives.length > 0) {
          try {
            const bestRouteId = await selectBestRoute(routeAlternatives, preference);
            const bestRoute = routeAlternatives.find(route => route.id === bestRouteId);
            setSelectedRoute(bestRoute || routeAlternatives[0]);
            setAiSelection(bestRouteId);
            
            // Pass route data to parent component
            handleRoutesLoaded(routeAlternatives, bestRoute || routeAlternatives[0]);
          } catch (aiError) {
            console.error('AI route selection failed:', aiError);
            // Fallback to first route
            setSelectedRoute(routeAlternatives[0]);
            handleRoutesLoaded(routeAlternatives, routeAlternatives[0]);
          }
        } else {
          console.warn('No route alternatives found');
        }
      } catch (err) {
        console.error('Route Error:', err.message);
        console.error('Full error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (origin && destination) {
      fetchRoutes();
    }
  }, [origin, destination, Travelmode, preference, handleRoutesLoaded]);

  const getRouteColor = (routeId) => {
    if (routeId === selectedRoute?.id) {
      return '#10B981'; // Green for selected route
    }
    return '#3B82F6'; // Blue for other routes
  };

  const getRouteWeight = (routeId) => {
    if (routeId === selectedRoute?.id) {
      return 6; // Thicker for selected route
    }
    return 3; // Thinner for other routes
  };

  return (
    <div className="w-full">
      {/* Route Information Panel */}
      <div className="mb-6 bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Route Options</h3>
        
        {loading && (
          <div className="text-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Finding optimal routes...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <span className="text-red-600 font-semibold">⚠️ Error:</span>
              <span className="ml-2 text-sm text-gray-600">
                {error}. Please try again.
              </span>
            </div>
          </div>
        )}

        {!loading && routes.length > 0 && (
          <div className="space-y-4">
            {aiSelection && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <div className="flex items-center">
                  <span className="text-green-600 font-semibold">🤖 AI Recommendation:</span>
                  <span className="ml-2 text-sm text-gray-600">
                    Route {aiSelection} selected based on your {preference} preference
                  </span>
                </div>
              </div>
            )}
            
            {!aiSelection && routes.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <div className="flex items-center">
                  <span className="text-yellow-600 font-semibold">⚠️ AI Unavailable:</span>
                  <span className="ml-2 text-sm text-gray-600">
                    Local Gemma API unavailable. Showing all available routes. Select manually based on your {preference} preference.
                  </span>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {routes.map((route) => (
                <div 
                  key={route.id}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    route.id === selectedRoute?.id 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setSelectedRoute(route);
                    handleRoutesLoaded(routes, route);
                  }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800">
                      Route {route.id}
                    </h4>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      route.type === 'cycling' 
                        ? 'bg-blue-100 text-blue-800' 
                        : route.Travelmode === 'motorcycle'
                        ? 'bg-purple-100 text-purple-800'
                        : route.Travelmode === 'truck'
                        ? 'bg-red-100 text-red-800'
                        : route.Travelmode === 'bus'
                        ? 'bg-indigo-100 text-indigo-800'
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {route.Travelmode || route.type}
                    </span>
                  </div>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Distance:</span>
                      <span className="font-medium">{route.distance} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{route.duration} min</span>
                    </div>
                    {route.type === 'driving' && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Fuel:</span>
                          <span className="font-medium">{route.fuelConsumption} L</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">CO₂:</span>
                          <span className="font-medium">{route.co2Emission} kg</span>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Eco Score:</span>
                      <span className={`font-medium ${
                        route.ecoScore >= 80 ? 'text-green-600' : 
                        route.ecoScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {route.ecoScore}/100
                      </span>
                    </div>
                  </div>
                  
                  {route.id === selectedRoute?.id && (
                    <div className="mt-2 text-green-600 text-xs font-medium">
                      ✓ Selected
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && routes.length === 0 && !error && (
          <div className="text-center text-gray-500 py-4">
            No routes found. Please check your origin and destination.
          </div>
        )}
      </div>
      
      <div className="w-full h-[500px] rounded-xl overflow-hidden shadow-md">
        <MapContainer
          center={positions.origin || [20.5937, 78.9629]} // Default: center of India
          zoom={7}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {positions.origin && (
            <Marker position={positions.origin}>
              <Popup>
                <div>
                  <strong>Origin:</strong><br />
                  {origin}
                </div>
              </Popup>
            </Marker>
          )}
          
          {positions.destination && (
            <Marker position={positions.destination}>
              <Popup>
                <div>
                  <strong>Destination:</strong><br />
                  {destination}
                </div>
              </Popup>
            </Marker>
          )}

          {routes.map((route) => (
            <Polyline 
              key={route.id}
              positions={route.geometry} 
              color={getRouteColor(route.id)}
              weight={getRouteWeight(route.id)}
              opacity={route.id === selectedRoute?.id ? 0.9 : 0.6}
            >
              <Popup>
                <div className="text-sm">
                  <strong>Route {route.id}</strong><br />
                  Distance: {route.distance} km<br />
                  Duration: {route.duration} min<br />
                  Vehicle: {route.Travelmode || route.type}<br />
                  {route.type === 'driving' && (
                    <>
                      Fuel: {route.fuelConsumption} L<br />
                      CO₂: {route.co2Emission} kg<br />
                    </>
                  )}
                  Eco Score: {route.ecoScore}/100
                </div>
              </Popup>
            </Polyline>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default EcoMap;
