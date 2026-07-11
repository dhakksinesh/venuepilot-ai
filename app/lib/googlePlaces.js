export async function getNearbyPlaces(lat, lng, type, radius) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=${type}&key=${apiKey}`;
  
  const response = await fetch(url);
  const data = await response.json();
  
  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places API Error: ${data.status} ${data.error_message || ''}`);
  }

  return (data.results || []).slice(0, 3).map(place => ({
    name: place.name,
    vicinity: place.vicinity,
    rating: place.rating || 0,
    opening_hours: place.opening_hours || { open_now: false },
    geometry: place.geometry
  }));
}
