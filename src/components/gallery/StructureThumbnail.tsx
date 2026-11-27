import type { ThumbnailKind } from '@/core/types';

export function StructureThumbnail({ kind }: { kind: ThumbnailKind }) {
  switch (kind) {
    case 'stack-array':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          {/* Open-top stack container */}
          <path
            d="M78 18 L78 96 L162 96 L162 18"
            fill="none"
            className="stroke-muted-foreground/50"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="86" y="72" width="68" height="18" rx="4" className="fill-primary/25 stroke-primary/60" strokeWidth="1.5" />
          <rect x="86" y="50" width="68" height="18" rx="4" className="fill-primary/40 stroke-primary/70" strokeWidth="1.5" />
          <rect x="86" y="28" width="68" height="18" rx="4" className="fill-primary stroke-primary" strokeWidth="1.5" />
          <text x="120" y="40" textAnchor="middle" className="fill-primary-foreground font-mono text-[9px] font-semibold">
            TOP
          </text>
          <path d="M180 37 L166 37" className="stroke-emerald-400" strokeWidth="2" strokeLinecap="round" />
          <text x="186" y="40" className="fill-emerald-400 font-mono text-[9px]">
            O(1)
          </text>
        </svg>
      );

    case 'stack-linked':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          {[32, 92, 152].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="40"
                width="42"
                height="28"
                rx="5"
                className={idx === 0 ? 'fill-primary/35 stroke-primary' : 'fill-muted stroke-border'}
                strokeWidth="1.5"
              />
              {idx < 2 && (
                <path
                  d={`M${x + 42} 54 L${x + 58} 54`}
                  className="stroke-muted-foreground"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
              )}
            </g>
          ))}
          <text x="53" y="32" textAnchor="middle" className="fill-primary font-mono text-[9px]">
            head
          </text>
        </svg>
      );

    case 'array-js':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${26 + i * 38}, 34)`}>
              <rect
                width="34"
                height="34"
                rx="4"
                className={
                  i === 3
                    ? 'fill-amber-500/15 stroke-amber-400/70'
                    : 'fill-primary/20 stroke-primary/60'
                }
                strokeWidth="1.5"
                strokeDasharray={i === 3 ? '3 2' : undefined}
              />
              <text x="17" y="21" textAnchor="middle" className="fill-foreground font-mono text-[10px]">
                {i === 3 ? 'hole' : (i + 1) * 10}
              </text>
              <text x="17" y="48" textAnchor="middle" className="fill-muted-foreground font-mono text-[8px]">
                [{i}]
              </text>
            </g>
          ))}
        </svg>
      );

    case 'array-typed':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          <rect x="24" y="36" width="192" height="32" rx="5" className="fill-sky-500/15 stroke-sky-400/70" strokeWidth="1.5" />
          {[1, 2, 3, 4, 5].map((n) => (
            <line
              key={n}
              x1={24 + n * 32}
              y1="36"
              x2={24 + n * 32}
              y2="68"
              className="stroke-sky-400/40"
              strokeWidth="1"
            />
          ))}
          <text x="120" y="26" textAnchor="middle" className="fill-sky-400 font-mono text-[9px]">
            Contiguous ArrayBuffer (Zero-Copy)
          </text>
          <text x="120" y="55" textAnchor="middle" className="fill-foreground font-mono text-[10px]">
            0x00 · 0x04 · 0x08 · 0x0C · 0x10
          </text>
        </svg>
      );

    case 'array-dynamic':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={30 + i * 24}
              y="22"
              width="20"
              height="20"
              rx="3"
              className="fill-primary/35 stroke-primary/70"
              strokeWidth="1.2"
            />
          ))}
          <path d="M80 48 L80 62" className="stroke-amber-400" strokeWidth="1.8" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={22 + i * 24}
              y="68"
              width="20"
              height="20"
              rx="3"
              className={
                i < 4
                  ? 'fill-primary/35 stroke-primary/70'
                  : 'fill-muted/40 stroke-border'
              }
              strokeWidth="1.2"
            />
          ))}
          <text x="172" y="36" className="fill-amber-400 font-mono text-[9px]">
            2x resize
          </text>
        </svg>
      );

    case 'linked-singly':
    case 'linked-doubly':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          {[22, 92, 162].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="38" width="48" height="30" rx="5" className="fill-primary/20 stroke-primary/70" strokeWidth="1.5" />
              <line x1={x + 32} y1="38" x2={x + 32} y2="68" className="stroke-primary/40" strokeWidth="1" />
              {idx < 2 && (
                <>
                  <path d={`M${x + 48} 49 L${x + 68} 49`} className="stroke-foreground/70" strokeWidth="1.5" />
                  {kind === 'linked-doubly' && (
                    <path d={`M${x + 68} 58 L${x + 48} 58`} className="stroke-emerald-400/80" strokeWidth="1.5" />
                  )}
                </>
              )}
            </g>
          ))}
        </svg>
      );

    case 'linked-indexed':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          <rect x="22" y="18" width="60" height="72" rx="6" className="fill-amber-500/15 stroke-amber-400/70" strokeWidth="1.4" />
          <text x="52" y="35" textAnchor="middle" className="fill-amber-400 font-mono text-[9px]">
            Map&lt;id&gt;
          </text>
          {[46, 66].map((y) => (
            <line key={y} x1="82" y1={y} x2="118" y2={y} className="stroke-amber-400/70" strokeWidth="1.5" strokeDasharray="3 2" />
          ))}
          <rect x="120" y="32" width="42" height="24" rx="4" className="fill-primary/25 stroke-primary/70" strokeWidth="1.4" />
          <rect x="174" y="32" width="42" height="24" rx="4" className="fill-primary/25 stroke-primary/70" strokeWidth="1.4" />
          <line x1="162" y1="44" x2="174" y2="44" className="stroke-foreground/70" strokeWidth="1.5" />
          <text x="168" y="80" textAnchor="middle" className="fill-emerald-400 font-mono text-[9px]">
            O(1) by ID
          </text>
        </svg>
      );

    case 'queue-naive':
    case 'queue-deque':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          <line x1="34" y1="34" x2="206" y2="34" className="stroke-muted-foreground/50" strokeWidth="2" />
          <line x1="34" y1="74" x2="206" y2="74" className="stroke-muted-foreground/50" strokeWidth="2" />
          {[46, 90, 134, 178].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y="42"
              width="34"
              height="24"
              rx="4"
              className={idx === 0 ? 'fill-rose-500/25 stroke-rose-400' : 'fill-primary/25 stroke-primary/70'}
              strokeWidth="1.5"
            />
          ))}
        </svg>
      );

    case 'queue-ring':
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          <circle cx="120" cy="55" r="34" fill="none" className="stroke-border" strokeWidth="10" />
          <path
            d="M120 21 A34 34 0 0 1 154 55 A34 34 0 0 1 120 89"
            fill="none"
            className="stroke-primary"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <text x="120" y="58" textAnchor="middle" className="fill-foreground font-mono text-[9px]">
            Ring
          </text>
        </svg>
      );

    case 'hash-chaining':
    case 'hash-probing':
    case 'hash-map-object':
    default:
      return (
        <svg viewBox="0 0 240 110" className="h-full w-full" aria-hidden="true">
          {[22, 46, 70].map((y, idx) => (
            <g key={y}>
              <rect x="34" y={y} width="32" height="18" rx="3" className="fill-muted stroke-border" strokeWidth="1.2" />
              <line x1="66" y1={y + 9} x2="96" y2={y + 9} className="stroke-muted-foreground" strokeWidth="1.4" />
              <rect x="96" y={y} width="46" height="18" rx="3" className="fill-primary/25 stroke-primary/70" strokeWidth="1.2" />
              {idx === 1 && (
                <>
                  <line x1="142" y1={y + 9} x2="162" y2={y + 9} className="stroke-amber-400" strokeWidth="1.4" />
                  <rect x="162" y={y} width="46" height="18" rx="3" className="fill-amber-500/20 stroke-amber-400" strokeWidth="1.2" />
                </>
              )}
            </g>
          ))}
        </svg>
      );
  }
}
