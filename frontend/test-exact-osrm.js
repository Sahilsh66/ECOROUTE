// Test that exactly matches getMultipleRoutes function parameters
import axios from 'axios';

const testExactOSRM = async () => {
  try {
    console.log('Testing OSRM API with exact getMultipleRoutes parameters...');
    
    // Delhi to Mumbai coordinates
    const startCoords = [28.7041, 77.1025]; // Delhi
    const endCoords = [19.0760, 72.8777];   // Mumbai
    
    // Format: lng,lat;lng,lat
    const coordinates = `${startCoords[1]},${startCoords[0]};${endCoords[1]},${endCoords[0]}`;
    
    console.log('Coordinates:', coordinates);
    
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}`;
    console.log('URL:', url);
    
    // Use the exact same parameters as getMultipleRoutes
    const response = await axios.get(url, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true',
        alternatives: 'true',
        max_alternatives: 3
      }
    });
    
    console.log('✅ Exact OSRM test successful!');
    console.log('Status:', response.status);
    console.log('Routes found:', response.data.routes?.length || 0);
    console.log('Distance:', response.data.routes?.[0]?.distance, 'meters');
    console.log('Duration:', response.data.routes?.[0]?.duration, 'seconds');
    
    return true;
  } catch (error) {
    console.error('❌ Exact OSRM test failed');
    console.error('Error:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
    return false;
  }
};

// Run the test
testExactOSRM(); 