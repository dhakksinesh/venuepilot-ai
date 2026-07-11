import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import WeatherWidget from '../../app/components/WeatherWidget/WeatherWidget';

describe('WeatherWidget', () => {
  it('renders gracefully with no data', () => {
    const { container } = render(<WeatherWidget weatherData={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('displays weather information correctly', () => {
    const mockData = {
      temperature: 25,
      weatherCondition: 'Sunny',
      precipitationProbability: 10,
      humidity: 50,
      windSpeed: 10,
      uvIndex: 4,
      iconBaseUri: 'http://example.com/icon.png'
    };

    render(<WeatherWidget weatherData={mockData} />);

    expect(screen.getByText('25°C')).toBeInTheDocument();
    expect(screen.getByText('Sunny')).toBeInTheDocument();
  });

  it('shows rain warning when probability > 40', () => {
    const mockData = { temperature: 20, weatherCondition: 'Rain', humidity: 60, windSpeed: 5, iconBaseUri: '', precipitationProbability: 50, uvIndex: 2 };
    render(<WeatherWidget weatherData={mockData} />);
    expect(screen.getByText(/UMBRELLA ALERT/i)).toBeInTheDocument();
  });

  it('shows UV warning when UV > 6', () => {
    const mockData = { temperature: 20, weatherCondition: 'Sunny', humidity: 40, windSpeed: 3, iconBaseUri: '', precipitationProbability: 10, uvIndex: 8 };
    render(<WeatherWidget weatherData={mockData} />);
    expect(screen.getByText(/SUNSCREEN ALERT/i)).toBeInTheDocument();
  });
});
