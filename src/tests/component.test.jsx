import { describe, it, expect } from 'vitest';
import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Dashboard from '../pages/Dashboard';
import { GlobalProvider } from '../context/GlobalContext';

describe('Component Rendering Tests', () => {
  it('renders Navbar correctly', () => {
    const { getByText } = render(
      <GlobalProvider>
        <BrowserRouter>
          <Navbar />
        </BrowserRouter>
      </GlobalProvider>
    );
    expect(getByText(/BharatSetu AI/i)).toBeDefined();
  });

  it('renders Dashboard correctly', () => {
    const { getAllByText } = render(
      <GlobalProvider>
        <BrowserRouter>
          <Dashboard />
        </BrowserRouter>
      </GlobalProvider>
    );
    expect(getAllByText(/AI Assistant/i).length).toBeGreaterThan(0);
    expect(getAllByText(/Schemes/i).length).toBeGreaterThan(0);
  });
});
