// Direct test of OSRM API for Delhi to Mumbai
import axios from 'axios';

const testDirectOSRM = async () => {
  try {
    console.log('Testing direct OSRM API for Delhi to Mumbai...');
    
    // Delhi to Mumbai coordinates
    const startCoords = [28.7041, 77.1025]; // Delhi
    const endCoords = [19.0760, 72.8777];   // Mumbai
    
    // Format: lng,lat;lng,lat
    const coordinates = `${startCoords[1]},${startCoords[0]};${endCoords[1]},${endCoords[0]}`;
    
    console.log('Start coords:', startCoords);
    console.log('End coords:', endCoords);
    console.log('Formatted coordinates:', coordinates);
    
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}`;
    console.log('URL:', url);
    
    const response = await axios.get(url, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true'
      }
    });
    
    console.log('✅ Direct OSRM test successful!');
    console.log('Status:', response.status);
    console.log('Routes found:', response.data.routes?.length || 0);
    console.log('Distance:', response.data.routes?.[0]?.distance, 'meters');
    console.log('Duration:', response.data.routes?.[0]?.duration, 'seconds');
    
    return true;
  } catch (error) {
    console.error('❌ Direct OSRM test failed');
    console.error('Error:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
    return false;
  }
};

// Run the test
testDirectOSRM(); 