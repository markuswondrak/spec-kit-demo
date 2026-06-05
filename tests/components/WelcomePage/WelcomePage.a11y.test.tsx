import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WelcomePage from '@/components/WelcomePage/WelcomePage';
import { WelcomeContent } from '@/types/welcome';

const defaultContent: WelcomeContent = {
  title: 'Welcome to FinControl',
  subtitle: 'Your Personal Financial Management Companion',
  description: 'FinControl helps you track expenses.',
  features: [],
  ctaText: 'Get Started',
  ctaLink: '/dashboard',
};

describe('AC-001: Screen Reader Support', () => {
  test('heading hierarchy is semantic (h1 for title)', () => {
    render(<WelcomePage content={defaultContent} />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Welcome to FinControl');
  });

  test('interactive elements have accessible names', () => {
    render(<WelcomePage content={defaultContent} />);

    const ctaButton = screen.getByRole('button', { name: /get started/i });
    expect(ctaButton).toBeInTheDocument();
  });
});

describe('AC-002: Keyboard Navigation', () => {
  test('CTA button is focusable and activates with Enter', async () => {
    const user = userEvent.setup();
    const onCtaClick = vi.fn();
    render(<WelcomePage content={defaultContent} onCtaClick={onCtaClick} />);

    const ctaButton = screen.getByRole('button', { name: /get started/i });
    ctaButton.focus();
    expect(ctaButton).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  test('CTA button activates with Space', async () => {
    const user = userEvent.setup();
    const onCtaClick = vi.fn();
    render(<WelcomePage content={defaultContent} onCtaClick={onCtaClick} />);

    const ctaButton = screen.getByRole('button', { name: /get started/i });
    ctaButton.focus();

    await user.keyboard(' ');
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });
});
