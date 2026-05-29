'use client';

import { useCallback, useState, useEffect } from 'react';
import { ActionResult } from '@/lib/types';

/**
 * Hook for handling server actions
 */
export function useServerAction<T>(
  action: (data: unknown) => Promise<ActionResult<T>>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const execute = useCallback(
    async (input: unknown) => {
      setLoading(true);
      setError(null);
      setData(null);

      try {
        const result = await action(input);
        if (result.success) {
          setData(result.data || null);
          return result;
        } else {
          setError(result.error || 'Có lỗi xảy ra');
          return result;
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Lỗi không xác định';
        setError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [action]
  );

  return {
    execute,
    loading,
    error,
    data,
  };
}

/**
 * Hook for toggling boolean state
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(prev => !prev);
  }, []);

  return [value, toggle] as const;
}

/**
 * Hook for debouncing values
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
