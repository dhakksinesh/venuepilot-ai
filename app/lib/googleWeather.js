export async function getWeatherForecast(lat, lng, eventDateTime) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  try {
    const url = `https://weather.googleapis.com/v1/forecast/hours:lookup?key=${apiKey}&location.latitude=${lat}&location.longitude=${lng}&hours=24`;
    const response = await fetch(url);
    if (!response.ok) {
      const errText = await response.text();
      console.warn('Weather API failed:', response.status, errText);
      return getMockWeather();
    }
    const data = await response.json();
    const eventTime = new Date(eventDateTime).getTime();
    const hours = data.forecastHours || [];
    if (!hours.length) return getMockWeather();
    const closest = hours.reduce((prev, curr) => {
      const prevDiff = Math.abs(new Date(prev.interval.startTime).getTime() - eventTime);
      const currDiff = Math.abs(new Date(curr.interval.startTime).getTime() - eventTime);
      return currDiff < prevDiff ? curr : prev;
    }, hours[0]);
    return parseHourlyForecast(closest);
  } catch (error) {
    console.warn('Weather API exception:', error.message);
    return getMockWeather();
  }
}

export async function getCurrentConditions(lat, lng) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  try {
    const url = `https://weather.googleapis.com/v1/currentConditions:lookup?key=${apiKey}&location.latitude=${lat}&location.longitude=${lng}`;
    const response = await fetch(url);
    if (!response.ok) {
      const errText = await response.text();
      console.warn('Weather current conditions failed:', response.status, errText);
      return getMockWeather();
    }
    const data = await response.json();
    // LookupCurrentConditionsResponse puts fields at the root (not under currentConditions).
    const c = data.currentConditions ?? data;
    return {
      temperature: c.temperature?.degrees ?? 24,
      weatherCondition: c.weatherCondition?.description?.text || c.weatherCondition?.type || 'Clear',
      precipitationProbability: c.precipitation?.probability?.percent ?? 0,
      humidity: c.relativeHumidity ?? c.humidity ?? 50,
      windSpeed: c.wind?.speed?.value ?? 10,
      uvIndex: c.uvIndex ?? 3,
      iconBaseUri: c.weatherCondition?.iconBaseUri || ''
    };
  } catch (error) {
    console.warn('Weather current conditions exception:', error.message);
    return getMockWeather();
  }
}

function parseHourlyForecast(hour) {
  return {
    temperature: hour.temperature?.degrees ?? 24,
    weatherCondition: hour.weatherCondition?.description?.text || hour.weatherCondition?.type || 'Clear',
    precipitationProbability: hour.precipitation?.probability?.percent ?? 0,
    humidity: hour.relativeHumidity ?? 50,
    windSpeed: hour.wind?.speed?.value ?? 10,
    uvIndex: hour.uvIndex ?? 3,
    iconBaseUri: hour.weatherCondition?.iconBaseUri || ''
  };
}

function getMockWeather() {
  return {
    temperature: 24,
    weatherCondition: 'Partly Cloudy',
    precipitationProbability: 10,
    humidity: 50,
    windSpeed: 12,
    uvIndex: 4,
    iconBaseUri: ''
  };
}
