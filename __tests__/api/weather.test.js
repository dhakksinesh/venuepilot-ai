import { describe, it, expect, vi } from 'vitest';

vi.mock('@/app/lib/googleWeather', () => ({
  getWeatherForecast: vi.fn(() => Promise.resolve({ temp: 22 })),
  getCurrentConditions: vi.fn(() => Promise.resolve({ temp: 25 }))
}));

const { GET } = await import('../../app/api/weather/route');

describe('/api/weather', () => {
  it('requires parameters', async () => {
    const req = { url: 'http://localhost/api/weather' };
    const res = await GET(req);
    expect(res.status).toBe(400);
  });

  it('returns valid data for correct params', async () => {
    const date = new Date(Date.now() + 86400000).toISOString();
    const req = { url: `http://localhost/api/weather?lat=10&lng=10&eventDateTime=${date}` };
    const res = await GET(req);
    const data = await res.json();
    expect(data.temp).toBe(22);
  });
});
