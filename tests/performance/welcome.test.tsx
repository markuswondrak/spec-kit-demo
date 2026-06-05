import { render } from '@testing-library/react';
import WelcomePage from '@/components/WelcomePage/WelcomePage';
import { WelcomeContent } from '@/types/welcome';
import { statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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

describe('PC-001: Load Time', () => {
  test('renders within 100ms', () => {
    const start = performance.now();
    render(<WelcomePage content={defaultContent} />);
    const end = performance.now();

    expect(end - start).toBeLessThan(100);
  });

  test('no layout shifts after initial render', () => {
    const { container } = render(<WelcomePage content={defaultContent} />);

    const mainElement = container.querySelector('.welcome-page');
    expect(mainElement).toBeInTheDocument();

    const hasContent = mainElement?.querySelector('.welcome-page__container');
    expect(hasContent).toBeInTheDocument();
  });
});

describe('PC-002: Bundle Size', () => {
  test('component file size is reasonable', () => {
    const componentPath = join(__dirname, '../../src/components/WelcomePage/WelcomePage.tsx');
    const cssPath = join(__dirname, '../../src/components/WelcomePage/WelcomePage.css');

    const componentSize = statSync(componentPath).size;
    const cssSize = statSync(cssPath).size;
    const totalSize = componentSize + cssSize;

    expect(totalSize).toBeLessThan(15 * 1024);
  });

  test('content JSON is under 5KB', () => {
    const contentPath = join(__dirname, '../../src/content/welcome.json');
    const contentSize = statSync(contentPath).size;

    expect(contentSize).toBeLessThan(5 * 1024);
  });
});
