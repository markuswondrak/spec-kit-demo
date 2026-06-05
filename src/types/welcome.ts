export interface FeatureItem {
  icon?: string;
  title: string;
  description: string;
}

export interface WelcomeContent {
  title: string;
  subtitle: string;
  description: string;
  features?: FeatureItem[];
  ctaText?: string;
  ctaLink?: string;
}

export interface WelcomePageProps {
  isReturningUser?: boolean;
  isAuthenticated?: boolean;
  content: WelcomeContent;
  onAcknowledge?: () => void;
  onCtaClick?: () => void;
}
