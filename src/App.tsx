import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import WelcomePage from './components/WelcomePage/WelcomePage';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import { loadWelcomeContent } from './utils/loadWelcomeContent';
import { recordVisit, getVisitState } from './utils/visitTracker';
import { isAuthenticated } from './utils/auth';
import { WelcomeContent } from './types/welcome';

const defaultFallback: WelcomeContent = {
  title: 'Welcome to FinControl',
  subtitle: 'Your Personal Financial Management Companion',
  description: 'FinControl helps you track expenses, manage budgets, and achieve your financial goals.',
};

export default function App() {
  const [content, setContent] = useState<WelcomeContent | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [isReturningUser, setIsReturningUser] = useState(false);

  useEffect(() => {
    loadWelcomeContent()
      .then((loadedContent) => {
        setContent(loadedContent);
        const visitState = getVisitState();
        setIsReturningUser(visitState.hasVisited);
        recordVisit();
      })
      .catch((err) => {
        console.error('Failed to load welcome content:', err);
        setError(err);
        setContent(defaultFallback);
      });
  }, []);

  const handleAcknowledge = () => {
    setIsReturningUser(true);
  };

  const handleCtaClick = () => {
    const authenticated = isAuthenticated();
    if (authenticated) {
      window.location.href = '/dashboard';
    } else {
      window.location.href = '/register';
    }
  };

  return (
    <ErrorBoundary>
      <Routes>
        <Route
          path="/"
          element={
            content ? (
              <WelcomePage
                content={content}
                isReturningUser={isReturningUser}
                isAuthenticated={isAuthenticated()}
                onAcknowledge={handleAcknowledge}
                onCtaClick={handleCtaClick}
              />
            ) : error ? (
              <WelcomePage content={defaultFallback} />
            ) : (
              <div role="status" aria-live="polite">Loading...</div>
            )
          }
        />
        <Route path="/register" element={<div>Register page (placeholder)</div>} />
        <Route path="/login" element={<div>Login page (placeholder)</div>} />
        <Route path="/dashboard" element={<div>Dashboard page (placeholder)</div>} />
      </Routes>
    </ErrorBoundary>
  );
}
