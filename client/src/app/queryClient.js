import { QueryClient } from "@tanstack/react-query";

// Retry policy for all queries: one automatic retry after the first failure,
// with exponential backoff (2s, 4s, 8s, ...) capped at 30 seconds.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000),
    },
  },
});
