export async function getTravelTime(originLat, originLng, destination, departureTime) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  let depTimeUnix = Math.floor(new Date(departureTime).getTime() / 1000);
  const nowUnix = Math.floor(Date.now() / 1000);
  if (depTimeUnix < nowUnix) {
    depTimeUnix = nowUnix; // Google Maps rejects past times
  }
  
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${originLat},${originLng}&destinations=${encodeURIComponent(destination)}&mode=driving&departure_time=${depTimeUnix}&key=${apiKey}`;
  
  const response = await fetch(url);
  const data = await response.json();
  
  if (data.status !== 'OK') {
    throw new Error(`Distance Matrix Error: ${data.status} ${data.error_message || ''}`);
  }

  const result = data.rows[0].elements[0];
  if (result.status !== 'OK') {
     throw new Error(`Route not found for element: ${result.status}`);
  }

  return {
    distance: result.distance.text,
    duration: result.duration.text,
    duration_in_traffic: result.duration_in_traffic ? result.duration_in_traffic.text : result.duration.text,
    duration_in_traffic_value: result.duration_in_traffic ? result.duration_in_traffic.value : result.duration.value
  };
}

export async function getRoute(originLat, originLng, destination) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${originLat},${originLng}&destination=${encodeURIComponent(destination)}&mode=driving&key=${apiKey}`;
  
  const response = await fetch(url);
  const data = await response.json();
  
  if (data.status !== 'OK') {
    throw new Error('Route not found');
  }
  
  const route = data.routes[0];
  const steps = route.legs[0].steps.map(s => s.html_instructions.replace(/<[^>]+>/g, ''));
  
  return {
    fullResponse: data,
    instructions: steps
  };
}
