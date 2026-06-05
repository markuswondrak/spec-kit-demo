import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from '@/App';

vi.mock('@/utils/loadWelcomeContent', () => ({
  loadWelcomeContent: vi.fn(),
}));

vi.mock('@/utils/visitTracker', () => ({
  getVisitState: vi.fn(() => ({ hasVisited: false, lastVisit: null })),
  recordVisit: vi.fn(),
}));

vi.mock('@/utils/auth', () => ({
  isAuthenticated: vi.fn(() => false),
}));

describe('App Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders WelcomePage at root route', async () => {
    const { loadWelcomeContent } = await import('@/utils/loadWelcomeContent');
    vi.mocked(loadWelcomeContent).mockResolvedValue({
      title: 'Welcome to FinControl',
      subtitle: 'Test Subtitle',
      description: 'Test Description',
    });

    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole('main')).toBeInTheDocument();
    });
  });

  test('displays loading state initially', async () => {
    const { loadWelcomeContent } = await import('@/utils/loadWelcomeContent');
    vi.mocked(loadWelcomeContent).mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ title: 'Test', subtitle: 'Test', description: 'Test' }), 100)),
    );

    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  test('shows fallback when content fails to load', async () => {
    const { loadWelcomeContent } = await import('@/utils/loadWelcomeContent');
    vi.mocked(loadWelcomeContent).mockRejectedValue(new Error('Failed to load'));

    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole('main')).toBeInTheDocument();
    });
  });

  test('records visit when content loads successfully', async () => {
    const { loadWelcomeContent } = await import('@/utils/loadWelcomeContent');
    const { recordVisit } = await import('@/utils/visitTracker');
    vi.mocked(loadWelcomeContent).mockResolvedValue({
      title: 'Welcome to FinControl',
      subtitle: 'Test Subtitle',
      description: 'Test Description',
    });

    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(recordVisit).toHaveBeenCalled();
    });
  });
});
