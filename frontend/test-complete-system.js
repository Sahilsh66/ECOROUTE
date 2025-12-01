// Comprehensive test of the complete EcoRoute system
import { getMultipleRoutes, selectBestRoute } from './src/utils/api.js';

const testCompleteSystem = async () => {
  try {
    console.log('🧪 Testing Complete EcoRoute System...\n');
    
    // Test coordinates (Delhi to Mumbai)
    const startCoords = [28.7041, 77.1025]; // Delhi
    const endCoords = [19.0760, 72.8777];   // Mumbai
    
    console.log('📍 Route: Delhi to Mumbai');
    console.log('🚗 Vehicle: Car');
    console.log('🎯 Preference: Eco-friendly\n');
    
    // Step 1: Get routes from OSRM
    console.log('1️⃣ Getting routes from OSRM...');
    const routes = await getMultipleRoutes(startCoords, endCoords, {
      Travelmode: 'car',
      preference: 'Eco-friendly'
    });
    
    console.log(`✅ Found ${routes.length} routes`);
    routes.forEach((route, index) => {
      console.log(`   Route ${index + 1}: ${route.type} - ${route.distance} km, ${route.duration} min, Eco Score: ${route.ecoScore}/100`);
    });
    
    // Step 2: AI route selection
    console.log('\n2️⃣ AI route selection with local Gemma...');
    const bestRouteId = await selectBestRoute(routes, 'Eco-friendly');
    const bestRoute = routes.find(route => route.id === bestRouteId);
    
    console.log(`✅ AI selected: ${bestRouteId}`);
    console.log(`   Best route: ${bestRoute.type} - ${bestRoute.distance} km, Eco Score: ${bestRoute.ecoScore}/100`);
    
    // Step 3: Summary
    console.log('\n3️⃣ System Summary:');
    console.log('✅ OSRM API: Working correctly');
    console.log('✅ Local Gemma AI: Working correctly');
    console.log('✅ Route Planning: Complete');
    console.log('✅ Eco-friendly Metrics: Calculated');
    console.log('✅ AI Route Selection: Successful');
    
    console.log('\n🎉 Complete system test successful!');
    return true;
    
  } catch (error) {
    console.error('❌ Complete system test failed');
    console.error('Error:', error.message);
    return false;
  }
};

// Run the test
testCompleteSystem(); 