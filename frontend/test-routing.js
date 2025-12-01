// Test script to verify OSRM API routing functionality
import { getMultipleRoutes } from './src/utils/api.js';

const testRouting = async () => {
  try {
    console.log('Testing OSRM API routing...');
    
    // Test coordinates (Delhi to Mumbai)
    const startCoords = [28.7041, 77.1025]; // Delhi
    const endCoords = [19.0760, 72.8777];   // Mumbai
    
    console.log('Start coordinates:', startCoords);
    console.log('End coordinates:', endCoords);
    
    const routes = await getMultipleRoutes(startCoords, endCoords, {
      Travelmode: 'car',
      preference: 'Eco-friendly'
    });
    
    console.log('✅ Routing test successful!');
    console.log('Number of routes found:', routes.length);
    
    routes.forEach((route, index) => {
      console.log(`\nRoute ${index + 1}:`);
      console.log(`  ID: ${route.id}`);
      console.log(`  Type: ${route.type}`);
      console.log(`  Distance: ${route.distance} km`);
      console.log(`  Duration: ${route.duration} minutes`);
      console.log(`  Fuel Consumption: ${route.fuelConsumption} L`);
      console.log(`  CO2 Emission: ${route.co2Emission} kg`);
      console.log(`  Eco Score: ${route.ecoScore}/100`);
    });
    
    return true;
  } catch (error) {
    console.error('❌ Routing test failed');
    console.error('Error:', error.message);
    console.error('Full error:', error);
    return false;
  }
};

// Run the test
testRouting(); 