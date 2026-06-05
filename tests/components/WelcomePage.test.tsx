import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WelcomePage from '@/components/WelcomePage/WelcomePage';
import { WelcomeContent } from '@/types/welcome';

const defaultContent: WelcomeContent = {
  title: 'Welcome to FinControl',
  subtitle: 'Your Personal Financial Management Companion',
  description: 'FinControl helps you track expenses, manage budgets, and achieve your financial goals.',
  features: [
    { icon: '📊', title: 'Expense Tracking', description: 'Monitor your spending patterns.' },
    { icon: '💰', title: 'Budget Management', description: 'Set and track budgets.' },
    { icon: '🎯', title: 'Savings Goals', description: 'Set financial goals and track progress.' },
  ],
  ctaText: 'Get Started',
  ctaLink: '/register',
};

describe('WelcomePage Component', () => {
  describe('renders title, subtitle, description', () => {
    test('displays title when provided', () => {
      render(<WelcomePage content={defaultContent} />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome to FinControl');
    });

    test('displays subtitle when provided', () => {
      render(<WelcomePage content={defaultContent} />);
      expect(screen.getByText('Your Personal Financial Management Companion')).toBeInTheDocument();
    });

    test('displays description when provided', () => {
      render(<WelcomePage content={defaultContent} />);
      expect(
        screen.getByText('FinControl helps you track expenses, manage budgets, and achieve your financial goals.'),
      ).toBeInTheDocument();
    });
  });

  describe('features list', () => {
    test('renders features section when features are provided', () => {
      render(<WelcomePage content={defaultContent} />);
      expect(screen.getByText('Expense Tracking')).toBeInTheDocument();
      expect(screen.getByText('Budget Management')).toBeInTheDocument();
      expect(screen.getByText('Savings Goals')).toBeInTheDocument();
    });

    test('renders feature icons when provided', () => {
      render(<WelcomePage content={defaultContent} />);
      expect(screen.getByText('📊')).toBeInTheDocument();
      expect(screen.getByText('💰')).toBeInTheDocument();
      expect(screen.getByText('🎯')).toBeInTheDocument();
    });

    test('does not render features section when features array is empty', () => {
      const contentWithoutFeatures: WelcomeContent = {
        ...defaultContent,
        features: [],
      };
      render(<WelcomePage content={contentWithoutFeatures} />);
      expect(screen.queryByText('Key Features')).not.toBeInTheDocument();
    });
  });

  describe('CTA button', () => {
    test('renders CTA button when ctaText and ctaLink are provided', () => {
      render(<WelcomePage content={defaultContent} />);
      expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
    });

    test('does not render CTA button when ctaText is missing', () => {
      const contentWithoutCta: WelcomeContent = {
        ...defaultContent,
        ctaText: undefined,
        ctaLink: undefined,
      };
      render(<WelcomePage content={contentWithoutCta} />);
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    test('calls onAcknowledge and onCtaClick when CTA is clicked', async () => {
      const user = userEvent.setup();
      const onAcknowledge = vi.fn();
      const onCtaClick = vi.fn();
      render(
        <WelcomePage
          content={defaultContent}
          onAcknowledge={onAcknowledge}
          onCtaClick={onCtaClick}
        />,
      );

      const ctaButton = screen.getByRole('button', { name: /get started/i });
      await user.click(ctaButton);

      expect(onAcknowledge).toHaveBeenCalledTimes(1);
      expect(onCtaClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('greeting', () => {
    test('shows "Welcome!" for first-time users', () => {
      render(<WelcomePage content={defaultContent} isReturningUser={false} />);
      expect(screen.getByText('Welcome!')).toBeInTheDocument();
    });

    test('shows "Welcome back!" for returning users', () => {
      render(<WelcomePage content={defaultContent} isReturningUser={true} />);
      expect(screen.getByText('Welcome back!')).toBeInTheDocument();
    });
  });

  describe('error state', () => {
    test('shows fallback on content load error (invalid content)', () => {
      const invalidContent: WelcomeContent = {
        title: '',
        subtitle: '',
        description: '',
      };
      render(<WelcomePage content={invalidContent} />);
      expect(screen.getByText('Welcome to FinControl')).toBeInTheDocument();
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });
  });
});
