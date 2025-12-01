// Simple test to verify OSRM API with known working coordinates
import axios from 'axios';

const testSimpleOSRM = async () => {
  try {
    console.log('Testing simple OSRM API...');
    
    // Test with simple coordinates (Berlin to Munich)
    const coordinates = '13.388860,52.517037;11.575382,48.137154';
    
    console.log('Coordinates:', coordinates);
    
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}`;
    console.log('URL:', url);
    
    const response = await axios.get(url, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true'
      }
    });
    
    console.log('✅ Simple OSRM test successful!');
    console.log('Status:', response.status);
    console.log('Routes found:', response.data.routes?.length || 0);
    console.log('Response:', response.data);
    
    return true;
  } catch (error) {
    console.error('❌ Simple OSRM test failed');
    console.error('Error:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
    return false;
  }
};

// Run the test
testSimpleOSRM(); 