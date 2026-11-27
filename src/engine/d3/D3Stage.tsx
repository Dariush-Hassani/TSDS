import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface D3StageSize {
  width: number;
  height: number;
}

interface D3StageProps {
  className?: string;
  minHeight?: number;
  onRender: (svg: SVGSVGElement, size: D3StageSize) => void;
}

/**
 * Clean React -> D3 boundary: React owns the outer container & <svg> mount node,
 * while D3 exclusively manages all child SVG elements and transitions.
 */
export function D3Stage({ className, minHeight = 380, onRender }: D3StageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [size, setSize] = useState<D3StageSize>({ width: 640, height: minHeight });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.max(320, Math.floor(rect.width));
      const height = Math.max(minHeight, Math.floor(rect.height));
      setSize((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [minHeight]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    onRender(svg, size);
  }, [onRender, size]);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      style={{ minHeight }}
      className={cn(
        'relative w-full overflow-hidden rounded-xl border border-border bg-muted/25',
        className,
      )}
    >
      <svg
        ref={svgRef}
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="block h-full w-full select-none"
      />
    </div>
  );
}
