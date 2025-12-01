// Test to verify if OSRM alternative routes work
import axios from 'axios';

const OSRM_BASE = 'https://router.project-osrm.org/route/v1';

const testAlternatives = async () => {
  console.log('🧪 Testing OSRM Alternative Routes...\n');
  
  // Test with a shorter route (more likely to get alternatives)
  // Delhi to Gurgaon (~33km)
  const startCoords = [28.6139, 77.2090]; // Delhi
  const endCoords = [28.4089, 77.0378];   // Gurgaon
  
  // Format: lng,lat;lng,lat (OSRM format)
  const coordinates = `${startCoords[1]},${startCoords[0]};${endCoords[1]},${endCoords[0]}`;
  
  console.log('📍 Test Route: Delhi to Gurgaon');
  console.log('Coordinates:', coordinates);
  console.log('');
  
  // Test 1: Without alternatives
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Test 1: Request WITHOUT alternatives');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  try {
    const url1 = `${OSRM_BASE}/driving/${coordinates}`;
    const response1 = await axios.get(url1, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true'
      }
    });
    
    console.log('✅ Success!');
    console.log(`   Routes returned: ${response1.data.routes?.length || 0}`);
    if (response1.data.routes?.length > 0) {
      response1.data.routes.forEach((route, i) => {
        console.log(`   Route ${i}: ${(route.distance / 1000).toFixed(2)} km, ${Math.round(route.duration / 60)} min`);
      });
    }
  } catch (error) {
    console.log('❌ Failed:', error.response?.data?.message || error.message);
  }
  
  console.log('');
  
  // Test 2: With alternatives=true (current implementation)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Test 2: Request WITH alternatives=true (NO max_alternatives)');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  try {
    const url2 = `${OSRM_BASE}/driving/${coordinates}`;
    const response2 = await axios.get(url2, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true',
        alternatives: 'true'
        // Note: NOT using max_alternatives (public server doesn't support it)
      }
    });
    
    console.log('✅ Success!');
    console.log(`   Routes returned: ${response2.data.routes?.length || 0}`);
    if (response2.data.routes?.length > 0) {
      response2.data.routes.forEach((route, i) => {
        console.log(`   Route ${i}: ${(route.distance / 1000).toFixed(2)} km, ${Math.round(route.duration / 60)} min`);
      });
      console.log(`   ✅ ALTERNATIVES WORKING! Found ${response2.data.routes.length} route(s)`);
    } else {
      console.log('   ⚠️  No routes returned');
    }
  } catch (error) {
    console.log('❌ Failed:', error.response?.data?.message || error.message);
    console.log('   Status:', error.response?.status);
    if (error.response?.data) {
      console.log('   Error details:', JSON.stringify(error.response.data, null, 2));
    }
  }
  
  console.log('');
  
  // Test 3: With alternatives=true AND max_alternatives (should fail)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Test 3: Request WITH alternatives=true AND max_alternatives=3');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('(This should fail - public server doesn\'t support max_alternatives)');
  try {
    const url3 = `${OSRM_BASE}/driving/${coordinates}`;
    const response3 = await axios.get(url3, {
      params: {
        overview: 'full',
        geometries: 'geojson',
        steps: 'true',
        alternatives: 'true',
        max_alternatives: 3
      }
    });
    
    console.log('✅ Unexpected success!');
    console.log(`   Routes returned: ${response3.data.routes?.length || 0}`);
  } catch (error) {
    console.log('❌ Expected failure:', error.response?.data?.message || error.message);
    console.log('   Status:', error.response?.status);
    console.log('   ✅ This confirms max_alternatives is NOT supported');
  }
  
  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📊 SUMMARY');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('If Test 2 returned 2+ routes, alternatives are WORKING ✅');
  console.log('If Test 2 returned only 1 route, alternatives may not be available for this route');
  console.log('If Test 3 failed, it confirms max_alternatives should NOT be used');
};

// Run the test
testAlternatives().catch(console.error);

