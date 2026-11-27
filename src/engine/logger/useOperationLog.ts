import { useCallback, useState } from 'react';
import type { OperationLogEntry } from '@/core/types';

const MAX_ENTRIES = 60;

export function useOperationLog() {
  const [entries, setEntries] = useState<OperationLogEntry[]>([]);

  const pushLog = useCallback((entry: Omit<OperationLogEntry, 'id' | 'timestamp'>) => {
    const now = new Date();
    const timestamp = now.toTimeString().slice(0, 8);
    const id = `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`;

    setEntries((prev) => [{ ...entry, id, timestamp }, ...prev].slice(0, MAX_ENTRIES));
  }, []);

  const clearLog = useCallback(() => {
    setEntries([]);
  }, []);

  return { entries, pushLog, clearLog };
}
