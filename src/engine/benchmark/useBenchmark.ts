import { useCallback, useEffect, useRef, useState } from 'react';
import type { BenchmarkResult } from '@/core/types';

export function useBenchmark() {
  const workerRef = useRef<Worker | null>(null);
  const [results, setResults] = useState<Record<string, BenchmarkResult>>({});
  const [runningId, setRunningId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const worker = new Worker(new URL('./benchmark.worker.ts', import.meta.url), {
      type: 'module',
    });

    worker.onmessage = (
      event: MessageEvent<{ requestId: string; result?: BenchmarkResult; error?: string }>,
    ) => {
      const { result, error: workerError } = event.data;
      setRunningId(null);
      if (workerError) {
        setError(workerError);
        return;
      }
      if (result) {
        setError(null);
        setResults((prev) => ({ ...prev, [result.scenarioId]: result }));
      }
    };

    workerRef.current = worker;
    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const run = useCallback((scenarioId: string, iterations: number) => {
    if (!workerRef.current) return;
    setRunningId(scenarioId);
    setError(null);
    workerRef.current.postMessage({
      requestId: `${scenarioId}-${Date.now()}`,
      scenarioId,
      iterations,
    });
  }, []);

  return { results, runningId, error, run };
}
