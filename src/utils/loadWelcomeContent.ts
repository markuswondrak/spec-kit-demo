import { WelcomeContent, FeatureItem } from '../types/welcome';

const MAX_TITLE_LENGTH = 100;
const MAX_SUBTITLE_LENGTH = 200;
const MAX_DESCRIPTION_LENGTH = 1000;
const MAX_FEATURE_TITLE_LENGTH = 50;
const MAX_FEATURE_DESCRIPTION_LENGTH = 200;

function validateFeatureItem(item: FeatureItem): string | null {
  if (!item.title || item.title.trim().length === 0) {
    return 'Feature title is required';
  }
  if (item.title.length > MAX_FEATURE_TITLE_LENGTH) {
    return `Feature title exceeds maximum length of ${MAX_FEATURE_TITLE_LENGTH} characters`;
  }
  if (!item.description || item.description.trim().length === 0) {
    return 'Feature description is required';
  }
  if (item.description.length > MAX_FEATURE_DESCRIPTION_LENGTH) {
    return `Feature description exceeds maximum length of ${MAX_FEATURE_DESCRIPTION_LENGTH} characters`;
  }
  return null;
}

export function validateWelcomeContent(content: unknown): WelcomeContent {
  if (!content || typeof content !== 'object') {
    throw new Error('Welcome content is invalid');
  }

  const data = content as Record<string, unknown>;

  if (!data.title || typeof data.title !== 'string' || data.title.trim().length === 0) {
    throw new Error('Welcome title is required');
  }
  if ((data.title as string).length > MAX_TITLE_LENGTH) {
    throw new Error(`Title exceeds maximum length of ${MAX_TITLE_LENGTH} characters`);
  }

  if (!data.subtitle || typeof data.subtitle !== 'string' || data.subtitle.trim().length === 0) {
    throw new Error('Welcome subtitle is required');
  }
  if ((data.subtitle as string).length > MAX_SUBTITLE_LENGTH) {
    throw new Error(`Subtitle exceeds maximum length of ${MAX_SUBTITLE_LENGTH} characters`);
  }

  if (!data.description || typeof data.description !== 'string' || data.description.trim().length === 0) {
    throw new Error('Welcome description is required');
  }
  if ((data.description as string).length > MAX_DESCRIPTION_LENGTH) {
    throw new Error(`Description exceeds maximum length of ${MAX_DESCRIPTION_LENGTH} characters`);
  }

  if (data.ctaText && !data.ctaLink) {
    throw new Error('ctaLink is required when ctaText is provided');
  }

  if (data.features) {
    if (!Array.isArray(data.features)) {
      throw new Error('Features must be an array');
    }
    for (const feature of data.features) {
      const error = validateFeatureItem(feature as FeatureItem);
      if (error) {
        throw new Error(error);
      }
    }
  }

  return {
    title: data.title as string,
    subtitle: data.subtitle as string,
    description: data.description as string,
    features: data.features as FeatureItem[] | undefined,
    ctaText: data.ctaText as string | undefined,
    ctaLink: data.ctaLink as string | undefined,
  };
}

export async function loadWelcomeContent(): Promise<WelcomeContent> {
  try {
    const module = await import('../content/welcome.json');
    return validateWelcomeContent(module.default);
  } catch (error) {
    console.error('Failed to load welcome content:', error);
    throw error;
  }
}
