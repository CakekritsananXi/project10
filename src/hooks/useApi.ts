import { useState, useEffect, useCallback } from 'react';
import { apiClient, ApiResponse } from '../services/api';

// Generic API hook
export const useApi = <T>(
  apiCall: () => Promise<ApiResponse<T>>,
  dependencies: React.DependencyList = []
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiCall();

      if (response.success) {
        setData(response.data);
        setError(null);
      } else {
        setError(response.error || 'An error occurred');
        setData(null);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setData(null);
      console.error('useApi error:', err);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    let isMounted = true;

    const executeApiCall = async () => {
      try {
        await fetchData();
      } catch (err) {
        if (isMounted) {
          console.error('Unhandled promise rejection in useApi:', err);
        }
      }
    };

    executeApiCall();

    return () => {
      isMounted = false;
    };
  }, [fetchData]);

  const refetch = useCallback(async () => {
    try {
      await fetchData();
    } catch (err) {
      console.error('Refetch error:', err);
    }
  }, [fetchData]);

  return { data, loading, error, refetch };
};

// Dashboard hooks
export function useDashboardMetrics() {
  return useApi(() => apiClient.getDashboardMetrics());
}

export function useRecentActivity() {
  return useApi(() => apiClient.getRecentActivity());
}

// Content hooks
export function usePosts(filters?: any) {
  return useApi(() => apiClient.getPosts(filters), [filters]);
}

export function useAnalytics(timeRange: string = '30d') {
  return useApi(() => apiClient.getAnalytics(timeRange), [timeRange]);
}

export function useContentPerformance() {
  return useApi(() => apiClient.getContentPerformance());
}

// Calendar hooks
export function useScheduledPosts(month: string) {
  return useApi(() => apiClient.getScheduledPosts(month), [month]);
}

// AI/Content Generation hooks
export function useTrendingTopics() {
  return useApi(() => apiClient.getTrendingTopics());
}

// Team hooks
export function useTeamMembers() {
  return useApi(() => apiClient.getTeamMembers());
}

export function useApprovalWorkflows() {
  return useApi(() => apiClient.getApprovalWorkflows());
}

// Mutation hook for API calls that modify data
export function useMutation<T, P = any>(
  mutationFn: (params: P) => Promise<ApiResponse<T>>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (params: P): Promise<ApiResponse<T>> => {
    setLoading(true);
    setError(null);

    try {
      const response = await mutationFn(params);

      if (!response.success) {
        setError(response.error || 'An error occurred');
      }

      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      return {
        success: false,
        error: errorMessage
      };
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
}