export function isValidCoordinates(lat, lng) {
  return typeof lat === 'number' && typeof lng === 'number' && !isNaN(lat) && !isNaN(lng);
}

export function parseAddress(addressString) {
  if (!addressString) return '';
  return addressString.trim();
}
