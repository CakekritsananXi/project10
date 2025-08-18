
import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, jest } from '@jest/globals';
import { useApi } from '../useApi';
import type { ApiResponse } from '../../services/api';

describe('useApi Hook', () => {
  it('should handle successful API calls', async () => {
    const mockApiCall = jest.fn().mockResolvedValue({
      success: true,
      data: { test: 'data' }
    } as ApiResponse<{ test: string }>);

    const { result } = renderHook(() => useApi(mockApiCall));

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBe(null);
    expect(result.current.error).toBe(null);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual({ test: 'data' });
    expect(result.current.error).toBe(null);
    expect(mockApiCall).toHaveBeenCalledTimes(1);
  });

  it('should handle API errors', async () => {
    const mockApiCall = jest.fn().mockResolvedValue({
      success: false,
      error: 'API Error',
      data: null
    } as ApiResponse<any>);

    const { result } = renderHook(() => useApi(mockApiCall));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBe(null);
    expect(result.current.error).toBe('API Error');
  });

  it('should handle promise rejections', async () => {
    const mockApiCall = jest.fn().mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useApi(mockApiCall));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBe(null);
    expect(result.current.error).toBe('Network error');
  });

  it('should support refetch functionality', async () => {
    let callCount = 0;
    const mockApiCall = jest.fn().mockImplementation(() => {
      callCount++;
      return Promise.resolve({
        success: true,
        data: { count: callCount }
      } as ApiResponse<{ count: number }>);
    });

    const { result } = renderHook(() => useApi(mockApiCall));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual({ count: 1 });

    await result.current.refetch();

    expect(result.current.data).toEqual({ count: 2 });
    expect(mockApiCall).toHaveBeenCalledTimes(2);
  });
});
