import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TravelInfo from '../../app/components/TravelInfo/TravelInfo';

describe('TravelInfo', () => {
  it('displays correct travel info and calculates leave time', () => {
    const d = new Date();
    d.setHours(d.getHours() + 2);

    const mockTravel = {
      travelTime: {
        distance: '10 km',
        duration_in_traffic: '30 mins',
        duration_in_traffic_value: 1800
      }
    };

    render(<TravelInfo travelData={mockTravel} eventDateTime={d.toISOString()} />);

    expect(screen.getByText('10 km')).toBeInTheDocument();
    expect(screen.getByText('30 mins')).toBeInTheDocument();
    expect(screen.getByText('You have time')).toBeInTheDocument();
  });

  it('highlights in red when user is late (past leave time)', () => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - 10);

    render(<TravelInfo travelData={{ travelTime: { duration_in_traffic: '5 mins', duration_in_traffic_value: 300, distance: '1km' } }} eventDateTime={d.toISOString()} />);

    expect(screen.getByText('You may be late!')).toBeInTheDocument();
  });
});
