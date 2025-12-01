import axios from 'axios';
import { config, calculateFuelConsumption, calculateCO2Emission, calculateEcoScore, calculateDuration } from '../config/env.js';

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org/search';
// Use OSRM (Open Source Routing Machine) which is more reliable and free
const OSRM_BASE = 'https://router.project-osrm.org/route/v1';

export const geocodePlace = async (place) => {
  try {
    const res = await axios.get(NOMINATIM_BASE, {
      params: {
        q: place,
        format: 'json',
        limit: 1,
      },
    });

    if (res.data.length === 0) throw new Error(`Location "${place}" not found`);
    const { lat, lon } = res.data[0];
    return [parseFloat(lat), parseFloat(lon)];
  } catch (error) {
    console.error(`Geocoding error for "${place}":`, error);
    throw error;
  }
};

export const getRoute = async (startCoords, endCoords, options = {}) => {
  const { Travelmode, preference } = options;
  
  // Validate coordinates
  if (!startCoords || !endCoords || 
      !Array.isArray(startCoords) || !Array.isArray(endCoords) ||
      startCoords.length !== 2 || endCoords.length !== 2 ||
      typeof startCoords[0] !== 'number' || typeof startCoords[1] !== 'number' ||
      typeof endCoords[0] !== 'number' || typeof endCoords[1] !== 'number') {
    throw new Error('Invalid coordinates provided. Expected arrays of [lat, lng] numbers.');
  }
  
  // Determine profile based on vehicle type
  let profile = 'driving';
  if (Travelmode === 'bicycle') {
    profile = 'cycling';
  } else if (Travelmode === 'walking') {
    profile = 'walking';
  }
  
  // OSRM uses lng,lat format (not lat,lng)
  // Format: lng1,lat1;lng2,lat2
  const startLng = startCoords[1];
  const startLat = startCoords[0];
  const endLng = endCoords[1];
  const endLat = endCoords[0];
  
  const coordinates = `${startLng},${startLat};${endLng},${endLat}`;
  
  console.log('OSRM API Request:', {
    profile,
    coordinates,
    startCoords,
    endCoords,
    startLng,
    startLat,
    endLng,
    endLat
  });

  try {
    // Build the URL - OSRM expects coordinates in the path, not encoded
    const url = `${OSRM_BASE}/${profile}/${coordinates}`;
    console.log('OSRM URL:', url);
    
    const res = await axios.get(url, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true',
        alternatives: 'true'
        // Note: Public OSRM server doesn't support max_alternatives parameter
      }
    });

    console.log('OSRM API Response status:', res.status);
    console.log('OSRM API Response data:', res.data);
    
    return res.data;
  } catch (error) {
    console.error('OSRM API Error:', error.response?.data || error.message);
    console.error('OSRM API Error status:', error.response?.status);
    console.error('OSRM API Error config:', error.config);
    throw error;
  }
};

// New function to get multiple route alternatives
export const getMultipleRoutes = async (startCoords, endCoords, options = {}) => {
  const { Travelmode, preference } = options;
  
  console.log('Getting multiple routes with:', { startCoords, endCoords, Travelmode, preference });
  
  // Validate coordinates
  if (!startCoords || !endCoords || 
      !Array.isArray(startCoords) || !Array.isArray(endCoords) ||
      startCoords.length !== 2 || endCoords.length !== 2 ||
      typeof startCoords[0] !== 'number' || typeof startCoords[1] !== 'number' ||
      typeof endCoords[0] !== 'number' || typeof endCoords[1] !== 'number') {
    throw new Error('Invalid coordinates provided. Expected arrays of [lat, lng] numbers.');
  }
  
  // Calculate distance and check if it's too long for OSRM
  const distance = calculateDistance(startCoords, endCoords);
  console.log(`Route distance: ${distance.toFixed(2)} km`);
  
  if (distance > 500) {
    console.log('Route distance is long - OSRM may fail, will use fallback routes');
  }
  
  // Get different route types based on preference
  const routeTypes = [];
  
  if (preference === 'Eco-friendly') {
    routeTypes.push('driving'); // Standard route
    routeTypes.push('cycling'); // Eco-friendly alternative
  } else if (preference === 'Save Fuel') {
    routeTypes.push('driving');
  } else if (preference === 'Save Cost') {
    routeTypes.push('driving');
  } else if (preference === 'Save Time') {
    routeTypes.push('driving');
  } else if (preference === 'Smooth Roads') {
    routeTypes.push('driving');
  } else if (preference === 'Balanced') {
    routeTypes.push('driving');
  } else {
    routeTypes.push('driving');
    routeTypes.push('cycling');
  }

  const routes = [];
  
  for (const profile of routeTypes) {
    try {
      // OSRM uses lng,lat format (not lat,lng)
      // Format: lng1,lat1;lng2,lat2
      const startLng = startCoords[1];
      const startLat = startCoords[0];
      const endLng = endCoords[1];
      const endLat = endCoords[0];
      
      const coordinates = `${startLng},${startLat};${endLng},${endLat}`;
      
      console.log(`Requesting ${profile} route with coordinates:`, coordinates);
      console.log('Start coords:', startCoords);
      console.log('End coords:', endCoords);
      console.log('Formatted coordinates:', coordinates);
      
      // Build the URL - OSRM expects coordinates in the path, not encoded
      const url = `${OSRM_BASE}/${profile}/${coordinates}`;
      console.log('OSRM URL:', url);
      
      // For long routes, don't request alternatives as OSRM doesn't support them
      const params = {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true'
      };
      
      // Only add alternatives for shorter routes
      // Note: Public OSRM server doesn't support max_alternatives parameter
      // It will return 1-2 alternatives by default when alternatives=true
      if (distance <= 500 && profile === 'driving') {
        params.alternatives = 'true';
        // Don't use max_alternatives - public server doesn't accept it
      }
      
      const res = await axios.get(url, { params });

      console.log(`${profile} route response:`, res.data);

      if (res.data.routes && res.data.routes.length > 0) {
        res.data.routes.forEach((route, index) => {
          const routeInfo = {
            id: `${profile}-${index}`,
            type: profile,
            distance: (route.distance / 1000).toFixed(2), // Convert to km
            duration: Math.round(route.duration / 60), // Convert to minutes
            geometry: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]), // Convert back to lat,lng for Leaflet
            steps: route.legs[0].steps,
            preference: preference,
            Travelmode: Travelmode
          };
          
          // Calculate eco-friendly metrics based on vehicle type
          if (profile === 'driving') {
            routeInfo.fuelConsumption = calculateFuelConsumption(routeInfo.distance, Travelmode);
            routeInfo.co2Emission = calculateCO2Emission(routeInfo.fuelConsumption);
            routeInfo.ecoScore = calculateEcoScore(routeInfo.co2Emission);
          } else {
            routeInfo.fuelConsumption = 0;
            routeInfo.co2Emission = 0;
            routeInfo.ecoScore = 100;
          }
          
          routes.push(routeInfo);
        });
      } else {
        console.warn(`No routes found for ${profile} profile`);
      }
    } catch (error) {
      console.error(`Error getting ${profile} route:`, error);
      console.error(`Error details:`, error.response?.data);
      console.error(`Error status:`, error.response?.status);
      console.error(`Error URL:`, error.config?.url);
      
      // Check if it's a distance-related issue
      const distance = calculateDistance(startCoords, endCoords);
      if (distance > 500) {
        console.log(`Route distance (${distance.toFixed(2)} km) may be too long for OSRM API`);
      }
      
      // Create a fallback route for this profile
      const fallbackDistance = distance;
      const fallbackRoute = {
        id: `${profile}-fallback`,
        type: profile,
        distance: fallbackDistance.toFixed(2),
        duration: calculateDuration(fallbackDistance, Travelmode), // Use vehicle-specific duration
        geometry: [startCoords, endCoords],
        steps: [],
        preference: preference,
        Travelmode: Travelmode,
        fuelConsumption: profile === 'driving' ? calculateFuelConsumption(fallbackDistance, Travelmode) : 0,
        co2Emission: profile === 'driving' ? calculateCO2Emission(calculateFuelConsumption(fallbackDistance, Travelmode)) : 0,
        ecoScore: profile === 'driving' ? calculateEcoScore(calculateCO2Emission(calculateFuelConsumption(fallbackDistance, Travelmode))) : 100
      };
      
      console.log(`Created fallback route for ${profile}:`, fallbackRoute);
      routes.push(fallbackRoute);
    }
  }
  
  console.log('Final routes array:', routes);
  return routes;
};

// Helper function to calculate distance between two points
const calculateDistance = (coord1, coord2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (coord2[0] - coord1[0]) * Math.PI / 180;
  const dLon = (coord2[1] - coord1[1]) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(coord1[0] * Math.PI / 180) * Math.cos(coord2[0] * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Local Gemma API function to select the best route
export const selectBestRoute = async (routes, userPreference) => {
  try {
    if (!routes || routes.length === 0) {
      console.warn('No routes available for AI selection');
      return null;
    }

    const routeDescriptions = routes.map(route => ({
      id: route.id,
      type: route.type,
      distance: route.distance,
      duration: route.duration,
      fuelConsumption: route.fuelConsumption,
      co2Emission: route.co2Emission,
      ecoScore: route.ecoScore
    }));

    const prompt = `
You are an AI route optimization expert. Analyze the following routes and select the best one based on the user preference.

User Preference: ${userPreference}

Available Routes:
${routeDescriptions.map(route => `
Route ${route.id}:
- Type: ${route.type}
- Distance: ${route.distance} km
- Duration: ${route.duration} minutes
- Fuel Consumption: ${route.fuelConsumption} L
- CO2 Emission: ${route.co2Emission} kg
- Eco Score: ${route.ecoScore}/100
`).join('')}

Based on the ${userPreference} preference, which route is best?

IMPORTANT: Respond with ONLY the route ID (e.g., "driving-0" or "cycling-0"). Do not include any other text.
`;

    console.log('Sending request to local Gemma API with prompt:', prompt);
    console.log('API URL:', config.GEMMA_API_URL);

    const response = await fetch(config.GEMMA_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: config.GEMMA_MODEL,
        messages: [
          {
            role: 'system',
            content: 'You are a route optimization expert. Return only the route ID of the best option.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const responseData = await response.json();
    console.log('Gemma API Response:', responseData);
    
    // Gemma API returns response in a different format
    const selectedRouteId = responseData.message?.content?.trim() || responseData.response?.trim();
    console.log('AI selected route:', selectedRouteId);
    
    // Validate that the AI returned a valid route ID
    const validRouteIds = routes.map(route => route.id);
    if (selectedRouteId && validRouteIds.includes(selectedRouteId)) {
      return selectedRouteId;
    } else {
      console.log('AI returned invalid route ID, using fallback selection');
      // For eco-friendly preference, prefer cycling if available, otherwise driving
      if (userPreference === 'Eco-friendly') {
        const cyclingRoute = routes.find(route => route.type === 'cycling');
        if (cyclingRoute) return cyclingRoute.id;
      }
      // Fallback to first route
      return routes[0]?.id || null;
    }
  } catch (error) {
    console.error('Gemma API Error:', error);
    console.error('Gemma API Error details:', error.response?.data);
    // Fallback: return the first route
    return routes[0]?.id || null;
  }
};
