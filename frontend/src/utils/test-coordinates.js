// Test coordinate formatting for OSRM API
// This file can be run in the browser console to test coordinate formatting

export const testCoordinates = () => {
  // Delhi coordinates (lat, lng)
  const delhi = [28.7041, 77.1025];
  // Patna coordinates (lat, lng)
  const patna = [25.5941, 85.1376];
  
  // OSRM expects lng,lat format
  const osrmFormat = `${delhi[1]},${delhi[0]};${patna[1]},${patna[0]}`;
  
  console.log('Original coordinates (lat, lng):');
  console.log('Delhi:', delhi);
  console.log('Patna:', patna);
  console.log('OSRM format (lng,lat):', osrmFormat);
  
  // Test URL
  const testUrl = `https://router.project-osrm.org/route/v1/driving/${osrmFormat}?overview=full&geometries=geojson&steps=true`;
  console.log('Test URL:', testUrl);
  
  return {
    delhi,
    patna,
    osrmFormat,
    testUrl
  };
};

// Test distance calculation
export const testDistance = () => {
  const delhi = [28.7041, 77.1025];
  const patna = [25.5941, 85.1376];
  
  const R = 6371; // Earth's radius in km
  const dLat = (patna[0] - delhi[0]) * Math.PI / 180;
  const dLon = (patna[1] - delhi[1]) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(delhi[0] * Math.PI / 180) * Math.cos(patna[0] * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  
  console.log('Calculated distance between Delhi and Patna:', distance.toFixed(2), 'km');
  return distance;
}; 
testDistance();