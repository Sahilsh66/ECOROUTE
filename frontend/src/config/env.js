// Environment configuration
export const config = {
  // Local Gemma API Configuration
  GEMMA_API_URL: 'http://localhost:11434/api/chat',
  GEMMA_MODEL: 'gemma:2b',
  
  // Map Configuration
  DEFAULT_CENTER: [20.5937, 78.9629], // Center of India
  DEFAULT_ZOOM: 7,
  
  // Route Configuration
  MAX_ALTERNATIVES: 3,
  // Average Indian petrol/diesel price (₹/L) - approx. ₹105 as of 2025
  FUEL_PRICE_PER_LITER: 105,
  // Approximate carbon cost in India (₹/kg CO2) based on ~₹500/tonne
  CARBON_TAX_PER_KG: 0.5,
  
  // Vehicle-specific fuel consumption rates (L/100km)
  VEHICLE_FUEL_CONSUMPTION: {
    car: 0.08,
    motorcycle: 0.03,
    truck: 0.25,
    bus: 0.35,
    bicycle: 0,
    walking: 0
  },
  
  // Vehicle-specific average speeds (km/h)
  VEHICLE_AVERAGE_SPEED: {
    car: 60,
    motorcycle: 45,
    truck: 50,
    bus: 55,
    bicycle: 15,
    walking: 5
  },
  
  CO2_PER_LITER: 2.31, // kg CO2 per liter of fuel
};

// Helper function to validate local Gemma API connection
export const validateGemmaConnection = async () => {
  try {
    const response = await fetch(config.GEMMA_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: config.GEMMA_MODEL,
        messages: [{ role: 'user', content: 'test' }],
        stream: false
      })
    });
    return response.ok;
  } catch (error) {
    return false;
  }
};

// Helper function to get fuel consumption for a given distance and vehicle
export const calculateFuelConsumption = (distanceKm, vehicle = 'car') => {
  const consumptionRate = config.VEHICLE_FUEL_CONSUMPTION[vehicle] || config.VEHICLE_FUEL_CONSUMPTION.car;
  return (distanceKm * consumptionRate).toFixed(2);
};

// Helper function to get CO2 emissions for a given fuel consumption
export const calculateCO2Emission = (fuelConsumptionL) => {
  return (fuelConsumptionL * config.CO2_PER_LITER).toFixed(2);
};

// Helper function to calculate eco score
export const calculateEcoScore = (co2EmissionKg) => {
  const emission = Number(co2EmissionKg) || 0;
  const BASELINE_CO2 = 200; // kg CO₂ budget for long intercity trips
  const normalized = Math.min(emission / BASELINE_CO2, 1);
  return Math.round((1 - normalized) * 100);
};

// Helper function to calculate duration based on distance and vehicle
export const calculateDuration = (distanceKm, vehicle = 'car') => {
  const averageSpeed = config.VEHICLE_AVERAGE_SPEED[vehicle] || config.VEHICLE_AVERAGE_SPEED.car;
  return Math.round((distanceKm / averageSpeed) * 60); // Convert to minutes
}; 