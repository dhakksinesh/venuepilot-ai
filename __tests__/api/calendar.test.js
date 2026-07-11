import { describe, it, expect, vi } from 'vitest';

vi.mock('@/auth', () => ({
  auth: vi.fn(() => Promise.resolve({ user: { email: 'test@example.com' }, accessToken: 'mock-token' }))
}));

vi.mock('@/app/lib/googleCalendar', () => ({
  getCalendarEvents: vi.fn(() => Promise.resolve([
    { id: '1', location: '123 Main St' },
    { id: '2', location: '' }
  ]))
}));

const { GET } = await import('../../app/api/calendar/route');

describe('/api/calendar', () => {
  it('returns authenticated data', async () => {
    const req = { url: 'http://localhost/api/calendar' };
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.length).toBe(2);
  });
});
