// src/tests/snapshots/Components.snapshot.test.tsx
import React from 'react';
import { render } from '@testing-library/react';
import Header from '../../components/Header';
import SubscriptionForm from '../../components/SubscriptionForm';
import FeaturedSection from '../../components/FeaturedSection';
import Testimonials from '../../components/Testimonials';
import Footer from '../../components/Footer';
import App from '../../App';

// Mock de todas las imágenes
jest.mock('../../assets/Logo 2.png', () => 'logo-mock.png');
jest.mock('../../assets/benefit1.png', () => 'benefit1-mock.png');
jest.mock('../../assets/benefit2.png', () => 'benefit2-mock.png');
jest.mock('../../assets/benefit3.png', () => 'benefit3-mock.png');
jest.mock('../../assets/avatar1.png', () => 'avatar1-mock.png');
jest.mock('../../assets/avatar2.png', () => 'avatar2-mock.png');
jest.mock('../../assets/avatar3.png', () => 'avatar3-mock.png');

describe('Snapshots de Componentes', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test('Header debe coincidir con el snapshot', () => {
    const { container } = render(<Header />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('SubscriptionForm debe coincidir con el snapshot', () => {
    const { container } = render(<SubscriptionForm />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('FeaturedSection debe coincidir con el snapshot', () => {
    const { container } = render(<FeaturedSection />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('Testimonials debe coincidir con el snapshot', () => {
    const { container } = render(<Testimonials />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('Footer debe coincidir con el snapshot', () => {
    const { container } = render(<Footer />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('App completa debe coincidir con el snapshot', () => {
    const { container } = render(<App />);
    expect(container.firstChild).toMatchSnapshot();
  });
});