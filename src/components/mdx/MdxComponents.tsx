import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Cpu, Info, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Callout({
  type = 'info',
  title,
  children,
}: {
  type?: 'info' | 'warning' | 'v8' | 'tip';
  title: string;
  children: ReactNode;
}) {
  const styles = {
    info: 'border-sky-500/35 bg-sky-500/8 text-foreground',
    warning: 'border-amber-500/40 bg-amber-500/8 text-foreground',
    v8: 'border-primary/40 bg-primary/8 text-foreground',
    tip: 'border-emerald-500/40 bg-emerald-500/8 text-foreground',
  };

  const icons = {
    info: <Info className="h-4 w-4 shrink-0 text-sky-400" />,
    warning: <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />,
    v8: <Cpu className="h-4 w-4 shrink-0 text-primary" />,
    tip: <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />,
  };

  return (
    <div className={cn('my-5 rounded-xl border p-4', styles[type])}>
      <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
        {icons[type]}
        <span>{title}</span>
      </div>
      <div className="text-sm leading-relaxed text-muted-foreground [&>p]:m-0">{children}</div>
    </div>
  );
}

export function DoDont({
  doTitle,
  dontTitle,
  doCode,
  dontCode,
  explanation,
}: {
  doTitle: string;
  dontTitle: string;
  doCode: string;
  dontCode: string;
  explanation?: string;
}) {
  return (
    <div className="my-5 space-y-3">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-rose-500/35 bg-card">
          <div className="flex items-center gap-2 border-b border-rose-500/25 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
            <XCircle className="h-4 w-4" />
            <span>{dontTitle}</span>
          </div>
          <pre className="!my-0 !rounded-none !border-0 !bg-transparent p-4 font-mono text-xs leading-6" dir="ltr">
            <code>{dontCode}</code>
          </pre>
        </div>

        <div className="overflow-hidden rounded-xl border border-emerald-500/35 bg-card">
          <div className="flex items-center gap-2 border-b border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            <span>{doTitle}</span>
          </div>
          <pre className="!my-0 !rounded-none !border-0 !bg-transparent p-4 font-mono text-xs leading-6" dir="ltr">
            <code>{doCode}</code>
          </pre>
        </div>
      </div>
      {explanation && <p className="text-xs text-muted-foreground">{explanation}</p>}
    </div>
  );
}

export const mdxComponents = {
  Callout,
  DoDont,
};
