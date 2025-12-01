// Test vehicle-specific calculations
import { calculateFuelConsumption, calculateDuration, calculateCO2Emission, calculateEcoScore } from '../config/env.js';

export const testVehicleCalculations = () => {
  const distance = 851.14; // km (Delhi to Patna)
  
  console.log('=== Vehicle-Specific Calculations Test ===');
  console.log('Distance: 851.14 km (Delhi to Patna)');
  console.log('');
  
  const vehicles = ['car', 'motorcycle', 'truck', 'bus', 'bicycle', 'walking'];
  
  vehicles.forEach(vehicle => {
    const fuel = calculateFuelConsumption(distance, vehicle);
    const duration = calculateDuration(distance, vehicle);
    const co2 = vehicle === 'bicycle' || vehicle === 'walking' ? 0 : calculateCO2Emission(fuel);
    const ecoScore = calculateEcoScore(co2);
    
    console.log(`${vehicle.toUpperCase()}:`);
    console.log(`  Duration: ${duration} min (${Math.floor(duration/60)}h ${duration%60}m)`);
    console.log(`  Fuel: ${fuel} L`);
    console.log(`  CO2: ${co2} kg`);
    console.log(`  Eco Score: ${ecoScore}/100`);
    console.log('');
  });
  
  return {
    distance,
    vehicles: vehicles.map(vehicle => ({
      vehicle,
      fuel: calculateFuelConsumption(distance, vehicle),
      duration: calculateDuration(distance, vehicle),
      co2: vehicle === 'bicycle' || vehicle === 'walking' ? 0 : calculateCO2Emission(calculateFuelConsumption(distance, vehicle)),
      ecoScore: calculateEcoScore(vehicle === 'bicycle' || vehicle === 'walking' ? 0 : calculateCO2Emission(calculateFuelConsumption(distance, vehicle)))
    }))
  };
};

// Run test if this file is executed directly
if (typeof window !== 'undefined') {
  // Browser environment
  window.testVehicleCalculations = testVehicleCalculations;
  console.log('Vehicle calculations test available. Run: testVehicleCalculations()');
} 