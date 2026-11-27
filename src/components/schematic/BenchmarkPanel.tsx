import { Gauge, Loader2, Play } from 'lucide-react';
import type { BenchmarkScenarioMeta } from '@/core/types';
import { useBenchmark } from '@/engine/benchmark/useBenchmark';
import { useI18n } from '@/i18n/I18nContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface BenchmarkPanelProps {
  scenarios: BenchmarkScenarioMeta[];
}

export function BenchmarkPanel({ scenarios }: BenchmarkPanelProps) {
  const { t, localize } = useI18n();
  const { results, runningId, error, run } = useBenchmark();

  if (scenarios.length === 0) return null;

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">{t.benchmark.title}</h3>
        </div>
        <p className="text-xs text-muted-foreground">{t.benchmark.subtitle}</p>
      </div>

      {error && (
        <div className="mt-3 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {scenarios.map((scenario) => {
          const res = results[scenario.id];
          const isRunning = runningId === scenario.id;

          return (
            <div
              key={scenario.id}
              className="flex flex-col justify-between gap-3 rounded-lg border border-border/80 bg-muted/25 p-4"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{localize(scenario.title)}</span>
                  <Badge variant="outline" className="font-mono text-[10px]" dir="ltr">
                    {scenario.iterations.toLocaleString()} {t.benchmark.iterations}
                  </Badge>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {localize(scenario.description)}
                </p>
              </div>

              {res && (
                <div
                  className="grid grid-cols-3 gap-2 rounded-md border border-border/60 bg-background/70 p-2.5 text-center"
                  dir="ltr"
                >
                  <div>
                    <div className="text-[10px] text-muted-foreground">{t.benchmark.totalTime}</div>
                    <div className="font-mono text-xs font-semibold text-foreground">
                      {res.totalMs} ms
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">{t.benchmark.throughput}</div>
                    <div className="font-mono text-xs font-semibold text-emerald-500">
                      {(res.opsPerSec / 1_000_000).toFixed(2)}M/s
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">{t.benchmark.perOp}</div>
                    <div className="font-mono text-xs font-semibold text-primary">
                      {res.nsPerOp} ns
                    </div>
                  </div>
                </div>
              )}

              <Button
                size="sm"
                variant="secondary"
                disabled={runningId !== null}
                onClick={() => run(scenario.id, scenario.iterations)}
                className="w-full"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    {t.benchmark.running}
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    {t.benchmark.run}
                  </>
                )}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
