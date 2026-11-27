import { Terminal, Trash2 } from 'lucide-react';
import type { ComplexityTier, OperationLogEntry } from '@/core/types';
import { useI18n } from '@/i18n/I18nContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

function tierVariant(tier: ComplexityTier) {
  switch (tier) {
    case 'constant':
      return 'success' as const;
    case 'amortized':
      return 'info' as const;
    case 'logarithmic':
      return 'default' as const;
    case 'linear':
      return 'warning' as const;
    case 'quadratic':
      return 'danger' as const;
  }
}

interface OperationLogPanelProps {
  entries: OperationLogEntry[];
  onClear: () => void;
}

export function OperationLogPanel({ entries, onClear }: OperationLogPanelProps) {
  const { t, localize } = useI18n();

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">{t.operationLog.title}</h3>
          <Badge variant="secondary" className="font-mono text-[11px]">
            {entries.length}
          </Badge>
        </div>
        {entries.length > 0 && (
          <Button variant="ghost" size="sm" onClick={onClear} className="h-7 px-2 text-xs">
            <Trash2 className="h-3.5 w-3.5" />
            {t.operationLog.clear}
          </Button>
        )}
      </div>

      <div className="max-h-[420px] flex-1 overflow-y-auto p-3">
        {entries.length === 0 ? (
          <div className="flex h-44 items-center justify-center px-4 text-center text-xs leading-relaxed text-muted-foreground">
            {t.operationLog.empty}
          </div>
        ) : (
          <ul className="space-y-2">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="rounded-lg border border-border/70 bg-muted/30 px-3 py-2.5 text-xs transition-colors"
              >
                <div className="flex items-center justify-between gap-2" dir="ltr">
                  <div className="flex items-center gap-2">
                    <code className="font-semibold text-foreground">{entry.operation}</code>
                    {entry.result !== undefined && (
                      <span className="font-mono text-muted-foreground">→ {entry.result}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant={tierVariant(entry.tier)} className="font-mono text-[11px]">
                      {entry.bigO}
                    </Badge>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {entry.timestamp}
                    </span>
                  </div>
                </div>
                <p className="mt-1.5 text-muted-foreground">{localize(entry.costDetail)}</p>
                {entry.v8Note && (
                  <p className="mt-1 rounded bg-primary/10 px-2 py-1 text-[11px] text-primary">
                    V8: {localize(entry.v8Note)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
