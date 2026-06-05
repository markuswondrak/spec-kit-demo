import { render, screen } from '@testing-library/react';
import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary';

describe('ErrorBoundary', () => {
  test('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Test Content</div>
      </ErrorBoundary>,
    );
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('renders fallback UI when child component throws', () => {
    const ThrowError = () => {
      throw new Error('Test error');
    };

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Welcome to FinControl')).toBeInTheDocument();
    expect(
      screen.getByText('Something went wrong. Please try refreshing the page.'),
    ).toBeInTheDocument();
  });

  test('renders custom fallback when provided', () => {
    const ThrowError = () => {
      throw new Error('Test error');
    };

    render(
      <ErrorBoundary fallback={<div>Custom Error</div>}>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Custom Error')).toBeInTheDocument();
  });
});
