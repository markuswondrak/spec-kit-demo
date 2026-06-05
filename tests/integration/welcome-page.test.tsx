import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import WelcomePage from '@/components/WelcomePage/WelcomePage';
import { WelcomeContent } from '@/types/welcome';

const defaultContent: WelcomeContent = {
  title: 'Welcome to FinControl',
  subtitle: 'Your Personal Financial Management Companion',
  description: 'FinControl helps you track expenses, manage budgets, and achieve your financial goals.',
  features: [
    { icon: '📊', title: 'Expense Tracking', description: 'Monitor your spending patterns.' },
  ],
  ctaText: 'Get Started',
  ctaLink: '/dashboard',
};

describe('First-Time User Journey', () => {
  test('renders WelcomePage with welcome content', async () => {
    render(
      <BrowserRouter>
        <WelcomePage content={defaultContent} isReturningUser={false} />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome to FinControl');
    });

    expect(screen.getByText('Your Personal Financial Management Companion')).toBeInTheDocument();
    expect(screen.getByText('Expense Tracking')).toBeInTheDocument();
  });
});

describe('Returning User Journey', () => {
  test('displays "Welcome back" message for returning users', async () => {
    render(
      <BrowserRouter>
        <WelcomePage content={defaultContent} isReturningUser={true} />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText('Welcome back!')).toBeInTheDocument();
    });

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome to FinControl');
  });

  test('applies returning user styling', async () => {
    const { container } = render(
      <BrowserRouter>
        <WelcomePage content={defaultContent} isReturningUser={true} />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(container.querySelector('.welcome-page--returning')).toBeInTheDocument();
    });
  });
});
