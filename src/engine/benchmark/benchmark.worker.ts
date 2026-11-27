import { ArrayStack } from '@/structures/stacks/array-stack/implementation';
import type { BenchmarkResult } from '@/core/types';

interface BenchmarkRequest {
  requestId: string;
  scenarioId: string;
  iterations: number;
}

interface BenchmarkResponse {
  requestId: string;
  result?: BenchmarkResult;
  error?: string;
}

function runScenario(scenarioId: string, iterations: number): number {
  switch (scenarioId) {
    case 'array-stack-push-pop-smi': {
      // Warmup for V8 TurboFan JIT
      const warm = new ArrayStack<number>();
      for (let i = 0; i < 5_000; i++) warm.push(i);
      for (let i = 0; i < 5_000; i++) warm.pop();

      const stack = new ArrayStack<number>();
      const half = Math.floor(iterations / 2);
      const start = performance.now();
      for (let i = 0; i < half; i++) {
        stack.push(i);
      }
      let checksum = 0;
      for (let i = 0; i < half; i++) {
        checksum += stack.pop() ?? 0;
      }
      const elapsed = performance.now() - start;
      if (checksum === -1) console.log(checksum);
      return elapsed;
    }

    case 'array-stack-push-only-growth': {
      const warm = new ArrayStack<number>();
      for (let i = 0; i < 5_000; i++) warm.push(i);

      const stack = new ArrayStack<number>();
      const start = performance.now();
      for (let i = 0; i < iterations; i++) {
        stack.push(i);
      }
      const elapsed = performance.now() - start;
      if (stack.size === -1) console.log(stack.size);
      return elapsed;
    }

    case 'array-stack-mixed-types-deopt': {
      // Forces PACKED_SMI -> PACKED_ELEMENTS transition in V8
      const warm = new ArrayStack<number | string>();
      for (let i = 0; i < 5_000; i++) warm.push(i % 2 === 0 ? i : 'v8');

      const stack = new ArrayStack<number | string>();
      const half = Math.floor(iterations / 2);
      const start = performance.now();
      for (let i = 0; i < half; i++) {
        stack.push(i % 2 === 0 ? i : 'tag');
      }
      let count = 0;
      for (let i = 0; i < half; i++) {
        if (stack.pop() !== undefined) count++;
      }
      const elapsed = performance.now() - start;
      if (count === -1) console.log(count);
      return elapsed;
    }

    default:
      throw new Error(`Unknown benchmark scenario: ${scenarioId}`);
  }
}

self.onmessage = (event: MessageEvent<BenchmarkRequest>) => {
  const { requestId, scenarioId, iterations } = event.data;
  try {
    const totalMs = Math.max(0.01, runScenario(scenarioId, iterations));
    const opsPerSec = Math.round((iterations / totalMs) * 1000);
    const nsPerOp = Number(((totalMs * 1_000_000) / iterations).toFixed(1));

    const response: BenchmarkResponse = {
      requestId,
      result: {
        scenarioId,
        iterations,
        totalMs: Number(totalMs.toFixed(2)),
        opsPerSec,
        nsPerOp,
      },
    };
    self.postMessage(response);
  } catch (err) {
    const response: BenchmarkResponse = {
      requestId,
      error: err instanceof Error ? err.message : 'Benchmark failed',
    };
    self.postMessage(response);
  }
};
