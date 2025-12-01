// Test OSRM API with Indian coordinates (shorter distance)
import axios from 'axios';

const testIndiaOSRM = async () => {
  try {
    console.log('Testing OSRM API with Indian coordinates...');
    
    // Test with coordinates in India (Delhi to Agra - shorter distance)
    const coordinates = '77.1025,28.7041;77.2090,27.1767';
    
    console.log('Coordinates:', coordinates);
    console.log('Distance: Delhi to Agra (shorter route)');
    
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}`;
    console.log('URL:', url);
    
    const response = await axios.get(url, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true'
      }
    });
    
    console.log('✅ India OSRM test successful!');
    console.log('Status:', response.status);
    console.log('Routes found:', response.data.routes?.length || 0);
    console.log('Distance:', response.data.routes?.[0]?.distance, 'meters');
    console.log('Duration:', response.data.routes?.[0]?.duration, 'seconds');
    
    return true;
  } catch (error) {
    console.error('❌ India OSRM test failed');
    console.error('Error:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
    return false;
  }
};

// Run the test
testIndiaOSRM(); 