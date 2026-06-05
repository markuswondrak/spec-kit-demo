import { WelcomePageProps, WelcomeContent } from '../../types/welcome';
import './WelcomePage.css';

function isValidContent(content: WelcomeContent): boolean {
  return (
    content.title.trim().length > 0 &&
    content.subtitle.trim().length > 0 &&
    content.description.trim().length > 0
  );
}

export default function WelcomePage({
  isReturningUser = false,
  isAuthenticated = false,
  content,
  onAcknowledge,
  onCtaClick,
}: WelcomePageProps) {
  if (!isValidContent(content)) {
    return (
      <div className="welcome-page welcome-page--error" role="alert" aria-live="polite">
        <h1>Welcome to FinControl</h1>
        <p>Something went wrong. Please try refreshing the page.</p>
      </div>
    );
  }

  const greeting = isReturningUser ? 'Welcome back' : 'Welcome';
  const returningClass = isReturningUser ? ' welcome-page--returning' : '';

  return (
    <main className={`welcome-page${returningClass}`} role="main" aria-label="Welcome page">
      <div className="welcome-page__container">
        <header className="welcome-page__header">
          <p className="welcome-page__greeting" aria-label={isReturningUser ? 'Returning user greeting' : 'First-time user greeting'}>
            {greeting}!
          </p>
          <h1 className="welcome-page__title">{content.title}</h1>
          <h2 className="welcome-page__subtitle">{content.subtitle}</h2>
          <p className="welcome-page__description">{content.description}</p>
        </header>

        {content.features && content.features.length > 0 && (
          <section className="welcome-page__features" aria-label="Key features">
            <h2>Key Features</h2>
            <ul className="welcome-page__feature-list">
              {content.features.map((feature, index) => (
                <li key={index} className="welcome-page__feature-item">
                  {feature.icon && <span className="welcome-page__feature-icon" aria-hidden="true">{feature.icon}</span>}
                  <h3 className="welcome-page__feature-title">{feature.title}</h3>
                  <p className="welcome-page__feature-description">{feature.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {content.ctaText && content.ctaLink && (
          <div className="welcome-page__cta-container">
            <button
              className="welcome-page__cta-button"
              onClick={() => {
                onAcknowledge?.();
                onCtaClick?.();
              }}
              aria-label={isAuthenticated ? 'Go to Dashboard' : content.ctaText}
              type="button"
            >
              {isAuthenticated ? 'Go to Dashboard' : content.ctaText}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
