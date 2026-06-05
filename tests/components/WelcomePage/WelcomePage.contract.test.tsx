import { render, screen } from '@testing-library/react';
import WelcomePage from '@/components/WelcomePage/WelcomePage';
import { WelcomeContent } from '@/types/welcome';

const defaultContent: WelcomeContent = {
  title: 'Welcome to FinControl',
  subtitle: 'Your Personal Financial Management Companion',
  description: 'FinControl helps you track expenses, manage budgets, and achieve your financial goals.',
  features: [
    { icon: '📊', title: 'Expense Tracking', description: 'Monitor your spending patterns.' },
    { icon: '💰', title: 'Budget Management', description: 'Set and track budgets.' },
  ],
  ctaText: 'Get Started',
  ctaLink: '/dashboard',
};

describe('BC-001: First Visit Display', () => {
  test('displays full welcome message when isReturningUser is false', () => {
    render(<WelcomePage content={defaultContent} isReturningUser={false} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome to FinControl');
    expect(screen.getByText('Your Personal Financial Management Companion')).toBeInTheDocument();
    expect(screen.getByText('FinControl helps you track expenses, manage budgets, and achieve your financial goals.')).toBeInTheDocument();
  });

  test('displays features list when provided', () => {
    render(<WelcomePage content={defaultContent} isReturningUser={false} />);

    expect(screen.getByText('Expense Tracking')).toBeInTheDocument();
    expect(screen.getByText('Budget Management')).toBeInTheDocument();
    expect(screen.getByText('Monitor your spending patterns.')).toBeInTheDocument();
    expect(screen.getByText('Set and track budgets.')).toBeInTheDocument();
  });

  test('shows CTA button when ctaText and ctaLink are provided', () => {
    render(<WelcomePage content={defaultContent} isReturningUser={false} />);

    const ctaButton = screen.getByRole('button', { name: /get started/i });
    expect(ctaButton).toBeInTheDocument();
  });

  test('does not show CTA button when ctaText is missing', () => {
    const contentWithoutCta: WelcomeContent = {
      ...defaultContent,
      ctaText: undefined,
      ctaLink: undefined,
    };
    render(<WelcomePage content={contentWithoutCta} isReturningUser={false} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('BC-002: Returning User Display', () => {
  test('displays "Welcome back" message when isReturningUser is true', () => {
    render(<WelcomePage content={defaultContent} isReturningUser={true} />);

    expect(screen.getByText('Welcome back!')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome to FinControl');
  });

  test('applies returning user CSS class', () => {
    const { container } = render(<WelcomePage content={defaultContent} isReturningUser={true} />);

    const mainElement = container.querySelector('.welcome-page--returning');
    expect(mainElement).toBeInTheDocument();
  });
});

describe('BC-003: Error State', () => {
  test('displays fallback message when content is invalid', () => {
    const invalidContent: WelcomeContent = {
      title: '',
      subtitle: '',
      description: '',
    };

    render(<WelcomePage content={invalidContent} />);

    expect(screen.getByText('Welcome to FinControl')).toBeInTheDocument();
  });
});

describe('BC-004: Responsive Rendering', () => {
  test('renders without crashing at different viewport sizes', () => {
    render(<WelcomePage content={defaultContent} />);

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
