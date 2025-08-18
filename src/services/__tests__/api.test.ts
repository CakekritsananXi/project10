
import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import { 
  getDashboardMetrics,
  getRecentActivity,
  getAnalytics,
  generateContent,
  analyzeContent 
} from '../api';

// Mock fetch globally
global.fetch = jest.fn();

describe('API Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (fetch as jest.MockedFunction<typeof fetch>).mockClear();
  });

  describe('getDashboardMetrics', () => {
    it('should return dashboard metrics on success', async () => {
      const mockMetrics = {
        followers: 124500,
        engagement: 4.8,
        reach: 89200,
        posts: 42,
        timeRange: '30d'
      };

      (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockMetrics,
      } as Response);

      const result = await getDashboardMetrics();

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockMetrics);
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/dashboard/metrics'),
        expect.any(Object)
      );
    });

    it('should handle network errors gracefully', async () => {
      (fetch as jest.MockedFunction<typeof fetch>).mockRejectedValueOnce(
        new TypeError('Failed to fetch')
      );

      const result = await getDashboardMetrics();

      expect(result.success).toBe(false);
      expect(result.error).toContain('Network connection failed');
    });

    it('should handle HTTP errors', async () => {
      (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      } as Response);

      const result = await getDashboardMetrics();

      expect(result.success).toBe(false);
      expect(result.error).toContain('HTTP 500');
    });
  });

  describe('getRecentActivity', () => {
    it('should return recent activity on success', async () => {
      const mockActivity = [
        {
          id: '1',
          type: 'post',
          title: 'New blog post published',
          description: 'Test description',
          timestamp: '2 hours ago',
          platform: 'LinkedIn'
        }
      ];

      (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockActivity,
      } as Response);

      const result = await getRecentActivity();

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockActivity);
    });
  });

  describe('generateContent', () => {
    it('should generate content successfully', async () => {
      const mockContent = 'Generated content example';
      const prompt = 'Test prompt';
      const type = 'caption';

      (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockContent,
      } as Response);

      const result = await generateContent(prompt, type);

      expect(result.success).toBe(true);
      expect(result.data).toBe(mockContent);
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/ai/generate-content'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ prompt, type })
        })
      );
    });
  });

  describe('analyzeContent', () => {
    it('should analyze content successfully', async () => {
      const mockAnalysis = {
        score: 85,
        suggestions: ['Add more emojis', 'Include hashtags'],
        sentiment: 'positive',
        readability: 'good',
        engagement_prediction: 75
      };

      (fetch as jest.MockedFunction<typeof fetch>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockAnalysis,
      } as Response);

      const result = await analyzeContent('Test content');

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockAnalysis);
    });
  });
});
