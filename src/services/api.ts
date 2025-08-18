// API Configuration
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://0.0.0.0:3001/api';

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Social Media Types
export interface SocialMediaPost {
  id: string;
  content: string;
  platforms: string[];
  scheduledAt?: string;
  publishedAt?: string;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  metrics?: {
    likes: number;
    shares: number;
    comments: number;
    reach: number;
  };
}

export interface AnalyticsData {
  followers: number;
  engagement: number;
  reach: number;
  posts: number;
  timeRange: string;
}

// API Client Class
class ApiClient {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    retries: number = 3
  ): Promise<ApiResponse<T>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        signal: controller.signal,
        ...options,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = 'An error occurred';

        try {
          const errorData = JSON.parse(errorText);
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
          errorMessage = errorText || `HTTP ${response.status}`;
        }

        return {
          success: false,
          error: errorMessage,
        };
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);

      if (error instanceof Error && error.name === 'AbortError') {
        return {
          success: false,
          error: 'Request timeout',
        };
      }

      if (retries > 0 && error instanceof Error && error.message.includes('fetch')) {
        console.log(`Retrying request to ${endpoint}, ${retries} attempts left`);
        await new Promise(resolve => setTimeout(resolve, 1000));
        return this.request<T>(endpoint, options, retries - 1);
      }

      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  // Dashboard API
  async getDashboardMetrics(): Promise<ApiResponse<AnalyticsData>> {
    return this.request<AnalyticsData>('/dashboard/metrics');
  }

  async getRecentActivity(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/dashboard/activity');
  }

  // Content API
  async createPost(post: Partial<SocialMediaPost>): Promise<ApiResponse<SocialMediaPost>> {
    return this.request<SocialMediaPost>('/posts', {
      method: 'POST',
      body: JSON.stringify(post),
    });
  }

  async getPosts(filters?: any): Promise<ApiResponse<SocialMediaPost[]>> {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request<SocialMediaPost[]>(`/posts${query}`);
  }

  async updatePost(id: string, updates: Partial<SocialMediaPost>): Promise<ApiResponse<SocialMediaPost>> {
    return this.request<SocialMediaPost>(`/posts/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  async deletePost(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/posts/${id}`, {
      method: 'DELETE',
    });
  }

  // Analytics API
  async getAnalytics(timeRange: string = '30d'): Promise<ApiResponse<any>> {
    return this.request<any>(`/analytics?timeRange=${timeRange}`);
  }

  async getContentPerformance(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/analytics/content-performance');
  }

  async getCompetitorAnalysis(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/analytics/competitors');
  }

  // Calendar API
  async getScheduledPosts(month: string): Promise<ApiResponse<SocialMediaPost[]>> {
    return this.request<SocialMediaPost[]>(`/calendar/posts?month=${month}`);
  }

  async schedulePost(post: SocialMediaPost): Promise<ApiResponse<SocialMediaPost>> {
    return this.request<SocialMediaPost>('/calendar/schedule', {
      method: 'POST',
      body: JSON.stringify(post),
    });
  }

  // AI/Content Generation API
  async generateContent(prompt: string, type: string): Promise<ApiResponse<string>> {
    return this.request<string>('/ai/generate-content', {
      method: 'POST',
      body: JSON.stringify({ prompt, type }),
    });
  }

  async analyzeContentPerformance(content: string): Promise<ApiResponse<any>> {
    return this.request<any>('/ai/analyze-content', {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
  }

  async getTrendingTopics(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/ai/trending-topics');
  }

  // Team/Collaboration API
  async getTeamMembers(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/team/members');
  }

  async getApprovalWorkflows(): Promise<ApiResponse<any[]>> {
    return this.request<any[]>('/collaboration/approvals');
  }

  async submitForApproval(postId: string, approvers: string[]): Promise<ApiResponse<void>> {
    return this.request<void>('/collaboration/submit-approval', {
      method: 'POST',
      body: JSON.stringify({ postId, approvers }),
    });
  }
}

export const apiClient = new ApiClient();
export default apiClient;