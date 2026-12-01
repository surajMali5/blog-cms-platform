import { useState, useCallback } from 'react';

export default function usePagination(initial = 1) {
  const [page, setPage] = useState(initial);
  const next = useCallback(() => setPage((p) => p + 1), []);
  const prev = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const reset = useCallback(() => setPage(1), []);
  return { page, setPage, next, prev, reset };
}
