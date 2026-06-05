import { validateWelcomeContent } from '@/utils/loadWelcomeContent';

describe('validateWelcomeContent', () => {
  describe('required field validation', () => {
    test('throws error when title is empty', () => {
      const content = { title: '', subtitle: 'Test', description: 'Test' };
      expect(() => validateWelcomeContent(content)).toThrow('Welcome title is required');
    });

    test('throws error when subtitle is empty', () => {
      const content = { title: 'Test', subtitle: '', description: 'Test' };
      expect(() => validateWelcomeContent(content)).toThrow('Welcome subtitle is required');
    });

    test('throws error when description is empty', () => {
      const content = { title: 'Test', subtitle: 'Test', description: '' };
      expect(() => validateWelcomeContent(content)).toThrow('Welcome description is required');
    });

    test('throws error when content is not an object', () => {
      expect(() => validateWelcomeContent(null)).toThrow('Welcome content is invalid');
      expect(() => validateWelcomeContent('string')).toThrow('Welcome content is invalid');
      expect(() => validateWelcomeContent(123)).toThrow('Welcome content is invalid');
    });
  });

  describe('length validation', () => {
    test('throws error when title exceeds 100 characters', () => {
      const content = {
        title: 'a'.repeat(101),
        subtitle: 'Test',
        description: 'Test',
      };
      expect(() => validateWelcomeContent(content)).toThrow('Title exceeds maximum length');
    });

    test('throws error when subtitle exceeds 200 characters', () => {
      const content = {
        title: 'Test',
        subtitle: 'a'.repeat(201),
        description: 'Test',
      };
      expect(() => validateWelcomeContent(content)).toThrow('Subtitle exceeds maximum length');
    });

    test('throws error when description exceeds 1000 characters', () => {
      const content = {
        title: 'Test',
        subtitle: 'Test',
        description: 'a'.repeat(1001),
      };
      expect(() => validateWelcomeContent(content)).toThrow('Description exceeds maximum length');
    });
  });

  describe('cta validation', () => {
    test('throws error when ctaText is provided without ctaLink', () => {
      const content = {
        title: 'Test',
        subtitle: 'Test',
        description: 'Test',
        ctaText: 'Click me',
      };
      expect(() => validateWelcomeContent(content)).toThrow('ctaLink is required when ctaText is provided');
    });

    test('accepts valid ctaText with ctaLink', () => {
      const content = {
        title: 'Test',
        subtitle: 'Test',
        description: 'Test',
        ctaText: 'Click me',
        ctaLink: '/dashboard',
      };
      expect(() => validateWelcomeContent(content)).not.toThrow();
    });
  });

  describe('feature validation', () => {
    test('throws error when feature title is empty', () => {
      const content = {
        title: 'Test',
        subtitle: 'Test',
        description: 'Test',
        features: [{ title: '', description: 'Test' }],
      };
      expect(() => validateWelcomeContent(content)).toThrow('Feature title is required');
    });

    test('throws error when feature title exceeds 50 characters', () => {
      const content = {
        title: 'Test',
        subtitle: 'Test',
        description: 'Test',
        features: [{ title: 'a'.repeat(51), description: 'Test' }],
      };
      expect(() => validateWelcomeContent(content)).toThrow('Feature title exceeds maximum length');
    });

    test('throws error when feature description exceeds 200 characters', () => {
      const content = {
        title: 'Test',
        subtitle: 'Test',
        description: 'Test',
        features: [{ title: 'Test', description: 'a'.repeat(201) }],
      };
      expect(() => validateWelcomeContent(content)).toThrow('Feature description exceeds maximum length');
    });
  });

  describe('valid content', () => {
    test('returns validated content when all fields are valid', () => {
      const content = {
        title: 'Test Title',
        subtitle: 'Test Subtitle',
        description: 'Test Description',
        features: [{ icon: '📊', title: 'Feature', description: 'Feature desc' }],
        ctaText: 'Get Started',
        ctaLink: '/dashboard',
      };
      const result = validateWelcomeContent(content);
      expect(result.title).toBe('Test Title');
      expect(result.subtitle).toBe('Test Subtitle');
      expect(result.description).toBe('Test Description');
      expect(result.features).toHaveLength(1);
      expect(result.ctaText).toBe('Get Started');
      expect(result.ctaLink).toBe('/dashboard');
    });
  });
});
