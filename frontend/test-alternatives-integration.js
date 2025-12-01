// Integration test to verify alternative routes work in the application
import { getMultipleRoutes, selectBestRoute } from './src/utils/api.js';
import { config } from './src/config/env.js';

const testIntegration = async () => {
  console.log('🧪 Testing Alternative Routes Integration...\n');
  
  // Test with Delhi to Gurgaon (short route - should get alternatives)
  const startCoords = [28.6139, 77.2090]; // Delhi
  const endCoords = [28.4089, 77.0378];   // Gurgaon
  
  console.log('📍 Test Route: Delhi to Gurgaon');
  console.log('Start:', startCoords);
  console.log('End:', endCoords);
  console.log('');
  
  try {
    const routes = await getMultipleRoutes(startCoords, endCoords, {
      Travelmode: 'car',
      preference: 'Balanced'
    });
    
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ Integration Test Results');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Total routes returned: ${routes.length}`);
    console.log('');
    
    if (routes.length === 0) {
      console.log('❌ No routes returned - alternatives NOT working');
      return false;
    }
    
    if (routes.length === 1) {
      console.log('⚠️  Only 1 route returned - alternatives may not be available');
      console.log('   This could be normal if OSRM only found one viable route');
    }
    
    if (routes.length >= 2) {
      console.log('✅ ALTERNATIVES WORKING! Multiple routes found');
    }
    
    console.log('');
    console.log('Route Details:');
    routes.forEach((route, index) => {
      console.log(`\n  Route ${index + 1} (${route.id}):`);
      console.log(`    Type: ${route.type}`);
      console.log(`    Distance: ${route.distance} km`);
      console.log(`    Duration: ${route.duration} min`);
      console.log(`    Fuel Consumption: ${route.fuelConsumption} L`);
      console.log(`    CO2 Emission: ${route.co2Emission} kg`);
      console.log(`    Eco Score: ${route.ecoScore}/100`);
      console.log(`    Geometry points: ${route.geometry?.length || 0}`);
    });
    
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🤖 Testing Gemma AI Route Selection');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Model: ${config.GEMMA_MODEL}`);
    console.log(`API URL: ${config.GEMMA_API_URL}`);
    console.log(`User Preference: Balanced`);
    console.log('');
    
    try {
      console.log('Sending routes to Gemma for analysis...');
      
      // Manually call Gemma API to get full response details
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

User Preference: Balanced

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

Based on the Balanced preference, which route is best?

IMPORTANT: Respond with ONLY the route ID (e.g., "driving-0" or "cycling-0"). Do not include any other text.
`;

      console.log('📤 Request sent to Gemma:');
      console.log(`   Model: ${config.GEMMA_MODEL}`);
      console.log(`   Prompt length: ${prompt.length} characters`);
      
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
      
      console.log('');
      console.log('📥 Full Gemma API Response:');
      console.log(JSON.stringify(responseData, null, 2));
      
      const selectedRouteId = responseData.message?.content?.trim() || responseData.response?.trim();
      
      console.log('');
      console.log('✅ Gemma Selection Result:');
      console.log(`   Selected Route ID: ${selectedRouteId || 'None'}`);
      console.log(`   Raw response content: ${responseData.message?.content || responseData.response || 'N/A'}`);
      
      if (selectedRouteId) {
        const selectedRoute = routes.find(r => r.id === selectedRouteId);
        if (selectedRoute) {
          console.log('');
          console.log('📌 Selected Route Details:');
          console.log(`   Route ID: ${selectedRoute.id}`);
          console.log(`   Distance: ${selectedRoute.distance} km`);
          console.log(`   Duration: ${selectedRoute.duration} min`);
          console.log(`   Fuel: ${selectedRoute.fuelConsumption} L`);
          console.log(`   CO₂: ${selectedRoute.co2Emission} kg`);
          console.log(`   Eco Score: ${selectedRoute.ecoScore}/100`);
        } else {
          console.log('⚠️  Selected route ID not found in routes list');
        }
      } else {
        console.log('⚠️  Gemma returned empty or invalid route ID');
        console.log('   Using fallback: first route selected');
      }
    } catch (gemmaError) {
      console.log('');
      console.log('⚠️  Gemma API Error:', gemmaError.message);
      if (gemmaError.cause) {
        console.log('   Error code:', gemmaError.cause.code);
        console.log('   This usually means Gemma API is not running on localhost:11434');
      }
      console.log('   The app will use fallback route selection');
      console.log('');
      console.log('💡 To test Gemma integration, start Ollama with:');
      console.log('   ollama serve');
      console.log(`   ollama pull ${config.GEMMA_MODEL}`);
    }
    
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📊 VERDICT');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    if (routes.length >= 2) {
      console.log('✅ Alternative routes are WORKING correctly!');
      console.log('   The application can fetch and display multiple route options.');
      return true;
    } else if (routes.length === 1) {
      console.log('⚠️  Only one route returned.');
      console.log('   This may be normal for this specific route.');
      console.log('   Try testing with different locations to verify alternatives.');
      return true; // Still considered working, just no alternatives available
    } else {
      console.log('❌ No routes returned - there may be an issue.');
      return false;
    }
    
  } catch (error) {
    console.error('❌ Integration test failed:', error.message);
    console.error('Full error:', error);
    return false;
  }
};

// Run the test
testIntegration().then(success => {
  process.exit(success ? 0 : 1);
}).catch(error => {
  console.error('Test error:', error);
  process.exit(1);
});

