import { useCallback, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ArrowDownToLine, ArrowUpFromLine, Eye, RotateCcw, Sparkles, Cpu } from 'lucide-react';
import type { VisualizerProps } from '@/core/types';
import { ArrayStack } from './implementation';
import { D3Stage, type D3StageSize } from '@/engine/d3/D3Stage';
import { useI18n } from '@/i18n/I18nContext';
import { useTheme } from '@/theme/ThemeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface StackNode {
  id: number;
  raw: number | string;
  label: string;
  kind: 'smi' | 'double' | 'object';
}

type V8ElementsKind =
  | 'PACKED_SMI_ELEMENTS'
  | 'PACKED_DOUBLE_ELEMENTS'
  | 'PACKED_ELEMENTS';

const MAX_VISUAL_ITEMS = 8;

function classifyValue(input: string): { raw: number | string; kind: StackNode['kind'] } {
  const trimmed = input.trim();
  if (trimmed !== '' && !Number.isNaN(Number(trimmed))) {
    const num = Number(trimmed);
    // V8 Smi on 64-bit pointer-compressed builds fits in signed 31-bit integer
    if (Number.isInteger(num) && num >= -1073741824 && num <= 1073741823) {
      return { raw: num, kind: 'smi' };
    }
    return { raw: num, kind: 'double' };
  }
  return { raw: trimmed, kind: 'object' };
}

function transitionElementsKind(
  current: V8ElementsKind,
  incoming: StackNode['kind'],
): V8ElementsKind {
  // V8 Elements Kinds lattice is strictly one-way (monotonically more general)
  if (current === 'PACKED_ELEMENTS' || incoming === 'object') return 'PACKED_ELEMENTS';
  if (current === 'PACKED_DOUBLE_ELEMENTS' || incoming === 'double') {
    return 'PACKED_DOUBLE_ELEMENTS';
  }
  return 'PACKED_SMI_ELEMENTS';
}

function estimateV8Capacity(size: number, currentCap: number): number {
  if (size <= currentCap) return currentCap;
  // Mirrors V8's NewElementsCapacity: old_cap + (old_cap >> 1) + 16 (scaled down for demo)
  return Math.max(size, currentCap === 0 ? 4 : Math.ceil(currentCap * 1.5) + 1);
}

export function ArrayStackVisualizer({ onLog, onClearLog }: VisualizerProps) {
  const { locale } = useI18n();
  const { theme } = useTheme();
  const stackRef = useRef(new ArrayStack<StackNode>(MAX_VISUAL_ITEMS));
  const nextIdRef = useRef(1);
  const autoValueRef = useRef(40);

  const [items, setItems] = useState<StackNode[]>(() => {
    const seed: StackNode[] = [
      { id: nextIdRef.current++, raw: 10, label: '10', kind: 'smi' },
      { id: nextIdRef.current++, raw: 20, label: '20', kind: 'smi' },
      { id: nextIdRef.current++, raw: 30, label: '30', kind: 'smi' },
    ];
    seed.forEach((n) => stackRef.current.push(n));
    return seed;
  });

  const [inputValue, setInputValue] = useState('40');
  const [elementsKind, setElementsKind] = useState<V8ElementsKind>('PACKED_SMI_ELEMENTS');
  const [simulatedCapacity, setSimulatedCapacity] = useState(4);
  const [peekPulseId, setPeekPulseId] = useState<number | null>(null);

  const handlePush = (customValue?: string) => {
    const rawStr = (customValue ?? inputValue).trim();
    if (!rawStr) return;

    if (stackRef.current.isFull()) {
      onLog({
        operation: `push(${rawStr})`,
        bigO: 'O(1)',
        tier: 'constant',
        result: 'RangeError (Overflow)',
        costDetail: {
          en: `Stack is full (${MAX_VISUAL_ITEMS}/${MAX_VISUAL_ITEMS}). Bounded capacity prevented unbounded growth.`,
          fa: `پشته پر است (${MAX_VISUAL_ITEMS}/${MAX_VISUAL_ITEMS}). محدودیت ظرفیت از رشد بی‌رویه‌ی حافظه جلوگیری کرد.`,
        },
      });
      return;
    }

    const { raw, kind } = classifyValue(rawStr);
    const node: StackNode = {
      id: nextIdRef.current++,
      raw,
      label: typeof raw === 'string' ? `"${raw}"` : String(raw),
      kind,
    };

    const prevKind = elementsKind;
    const nextKind = transitionElementsKind(prevKind, kind);
    const prevCap = simulatedCapacity;
    const nextSize = stackRef.current.push(node);
    const nextCap = estimateV8Capacity(nextSize, prevCap);
    const didGrow = nextCap > prevCap;

    setItems(stackRef.current.toArray());
    setElementsKind(nextKind);
    setSimulatedCapacity(nextCap);
    setPeekPulseId(null);

    if (customValue === undefined) {
      autoValueRef.current += 10;
      setInputValue(String(autoValueRef.current));
    }

    const kindChanged = nextKind !== prevKind;

    onLog({
      operation: `push(${node.label})`,
      bigO: didGrow ? 'O(n) resize · O(1)*' : 'O(1)*',
      tier: didGrow ? 'linear' : 'amortized',
      result: `size=${nextSize}`,
      costDetail: didGrow
        ? {
            en: `Backing array grew (${prevCap} → ${nextCap} slots): copied ${nextSize - 1} existing items + wrote index [${nextSize - 1}].`,
            fa: `آرایه‌ی پشت‌پرده بزرگ شد (${prevCap} ← ${nextCap} خانه): ${nextSize - 1} عنصر قبلی کپی شد و خانه [${nextSize - 1}] نوشته شد.`,
          }
        : {
            en: `Direct tail write at index [${nextSize - 1}]. 0 elements shifted.`,
            fa: `نوشتن مستقیم در انتهای آرایه (اندیس [${nextSize - 1}]). صفر عنصر جابه‌جا شد.`,
          },
      v8Note: kindChanged
        ? {
            en: `Elements Kind transitioned ${prevKind} → ${nextKind} (irreversible for this array!).`,
            fa: `تغییر یک‌طرفه‌ی Elements Kind از ${prevKind} به ${nextKind} (برای این آرایه برگشت‌ناپذیر است!).`,
          }
        : undefined,
    });
  };

  const handlePop = () => {
    const popped = stackRef.current.pop();
    setPeekPulseId(null);

    if (!popped) {
      onLog({
        operation: 'pop()',
        bigO: 'O(1)',
        tier: 'constant',
        result: 'undefined',
        costDetail: {
          en: 'Stack is empty. Returned undefined immediately.',
          fa: 'پشته خالی است. بلافاصله undefined برگردانده شد.',
        },
      });
      return;
    }

    setItems(stackRef.current.toArray());

    onLog({
      operation: 'pop()',
      bigO: 'O(1)',
      tier: 'constant',
      result: popped.label,
      costDetail: {
        en: `Decremented array.length (${stackRef.current.size + 1} → ${stackRef.current.size}). 0 elements shifted.`,
        fa: `کاهش array.length از ${stackRef.current.size + 1} به ${stackRef.current.size}. صفر عنصر جابه‌جا شد.`,
      },
      v8Note:
        elementsKind !== 'PACKED_SMI_ELEMENTS' &&
        stackRef.current.toArray().every((item) => item.kind === 'smi')
          ? {
              en: `Notice: Even though only SMIs remain, V8 keeps ${elementsKind} — transitions never downgrade.`,
              fa: `نکته: با وجود اینکه فقط عدد صحیح باقی مانده، V8 همچنان روی ${elementsKind} می‌ماند — تغییر نوع برنمی‌گردد.`,
            }
          : undefined,
    });
  };

  const handlePeek = () => {
    const top = stackRef.current.peek();
    if (!top) {
      onLog({
        operation: 'peek()',
        bigO: 'O(1)',
        tier: 'constant',
        result: 'undefined',
        costDetail: {
          en: 'Stack is empty. No memory dereference needed.',
          fa: 'پشته خالی است. هیچ خواندنی از حافظه انجام نشد.',
        },
      });
      return;
    }

    setPeekPulseId(top.id);
    setTimeout(() => setPeekPulseId(null), 900);

    onLog({
      operation: 'peek()',
      bigO: 'O(1)',
      tier: 'constant',
      result: top.label,
      costDetail: {
        en: `Direct indexed read at items[${stackRef.current.size - 1}] without mutating stack.`,
        fa: `خواندن مستقیم از اندیس items[${stackRef.current.size - 1}] بدون تغییر دادن پشته.`,
      },
    });
  };

  const handleClear = () => {
    stackRef.current.clear();
    setItems([]);
    setElementsKind('PACKED_SMI_ELEMENTS');
    setSimulatedCapacity(4);
    setPeekPulseId(null);
    autoValueRef.current = 10;
    setInputValue('10');
    onClearLog();

    onLog({
      operation: 'clear()',
      bigO: 'O(1)',
      tier: 'constant',
      result: 'size=0',
      costDetail: {
        en: 'Replaced backing array reference (`this.items = []`), letting GC reclaim old items.',
        fa: 'جایگزینی آرایه‌ی پشت‌پرده با آرایه‌ی جدید تا GC بتواند عناصر قبلی را آزاد کند.',
      },
      v8Note: {
        en: 'Fresh backing array resets V8 Elements Kind back to PACKED_SMI_ELEMENTS.',
        fa: 'آرایه‌ی جدید باعث ریست شدن Elements Kind به حالت سریع PACKED_SMI_ELEMENTS شد.',
      },
    });
  };

  const renderD3 = useCallback(
    (svgEl: SVGSVGElement, size: D3StageSize) => {
      const svg = d3.select(svgEl);
      const isDark = theme === 'dark';

      // Theme-aware palette
      const colors = {
        containerStroke: isDark ? '#475569' : '#94a3b8',
        containerBg: isDark ? 'rgba(30, 41, 59, 0.35)' : 'rgba(241, 245, 249, 0.7)',
        slotBorder: isDark ? '#334155' : '#cbd5e1',
        textPrimary: isDark ? '#f8fafc' : '#0f172a',
        textMuted: isDark ? '#94a3b8' : '#64748b',
        smiFill: isDark ? '#2563eb' : '#3b82f6',
        doubleFill: isDark ? '#d97706' : '#f59e0b',
        objectFill: isDark ? '#9333ea' : '#a855f7',
        peekStroke: '#10b981',
        pointerColor: '#10b981',
      };

      const itemFill = (kind: StackNode['kind']) =>
        kind === 'smi'
          ? colors.smiFill
          : kind === 'double'
            ? colors.doubleFill
            : colors.objectFill;

      // Layout coordinates
      const stageHeight = size.height;
      const boxWidth = Math.min(220, size.width * 0.44);
      const slotHeight = 36;
      const slotGap = 6;
      const boxHeight = MAX_VISUAL_ITEMS * (slotHeight + slotGap) + 18;
      const boxX = Math.max(40, size.width * 0.5 - boxWidth / 2);
      const boxTop = 44;
      const boxBottom = boxTop + boxHeight;

      // Initialize static layers once
      let root = svg.select<SVGGElement>('g.stack-root');
      if (root.empty()) {
        root = svg.append('g').attr('class', 'stack-root');
        root.append('g').attr('class', 'layer-container');
        root.append('g').attr('class', 'layer-items');
        root.append('g').attr('class', 'layer-pointer');
        root.append('g').attr('class', 'layer-memory');
      }

      // 1. Open-top Stack Container (U-shape)
      const containerLayer = root.select<SVGGElement>('g.layer-container');
      containerLayer.selectAll('*').remove();

      containerLayer
        .append('rect')
        .attr('x', boxX)
        .attr('y', boxTop)
        .attr('width', boxWidth)
        .attr('height', boxHeight)
        .attr('rx', 10)
        .attr('fill', colors.containerBg);

      // U-shaped open-top walls
      const uPath = `M ${boxX} ${boxTop} L ${boxX} ${boxBottom - 10} Q ${boxX} ${boxBottom} ${boxX + 10} ${boxBottom} L ${boxX + boxWidth - 10} ${boxBottom} Q ${boxX + boxWidth} ${boxBottom} ${boxX + boxWidth} ${boxBottom - 10} L ${boxX + boxWidth} ${boxTop}`;
      containerLayer
        .append('path')
        .attr('d', uPath)
        .attr('fill', 'none')
        .attr('stroke', colors.containerStroke)
        .attr('stroke-width', 3)
        .attr('stroke-linecap', 'round');

      // Top entry label
      containerLayer
        .append('text')
        .attr('x', boxX + boxWidth / 2)
        .attr('y', boxTop - 14)
        .attr('text-anchor', 'middle')
        .attr('fill', colors.textMuted)
        .attr('font-family', 'JetBrains Mono, monospace')
        .attr('font-size', 11)
        .text(`LIFO ENTRY / EXIT  (size: ${items.length}/${MAX_VISUAL_ITEMS})`);

      // Empty state message
      if (items.length === 0) {
        containerLayer
          .append('text')
          .attr('x', boxX + boxWidth / 2)
          .attr('y', boxTop + boxHeight / 2)
          .attr('text-anchor', 'middle')
          .attr('fill', colors.textMuted)
          .attr('font-family', 'JetBrains Mono, monospace')
          .attr('font-size', 12)
          .text('Empty Stack [ ]');
      }

      // 2. Stack Item Rectangles (Enter / Update / Exit transitions)
      const itemX = boxX + 12;
      const itemWidth = boxWidth - 24;
      const itemY = (index: number) =>
        boxBottom - 12 - (index + 1) * slotHeight - index * slotGap;

      const itemsLayer = root.select<SVGGElement>('g.layer-items');
      const selection = itemsLayer
        .selectAll<SVGGElement, StackNode>('g.stack-item')
        .data(items, (d) => d.id);

      // EXIT: Pop out upwards and fade
      selection
        .exit()
        .transition()
        .duration(320)
        .ease(d3.easeCubicIn)
        .attr('transform', `translate(${itemX}, ${boxTop - 52})`)
        .style('opacity', 0)
        .remove();

      // ENTER: Drop in from above opening
      const enter = selection
        .enter()
        .append('g')
        .attr('class', 'stack-item')
        .attr('transform', `translate(${itemX}, ${boxTop - 48})`)
        .style('opacity', 0);

      enter
        .append('rect')
        .attr('class', 'item-rect')
        .attr('width', itemWidth)
        .attr('height', slotHeight)
        .attr('rx', 7);

      enter
        .append('text')
        .attr('class', 'item-index')
        .attr('x', 12)
        .attr('y', slotHeight / 2 + 4)
        .attr('font-family', 'JetBrains Mono, monospace')
        .attr('font-size', 10)
        .attr('fill', 'rgba(255,255,255,0.75)');

      enter
        .append('text')
        .attr('class', 'item-value')
        .attr('x', itemWidth / 2)
        .attr('y', slotHeight / 2 + 4)
        .attr('text-anchor', 'middle')
        .attr('font-family', 'JetBrains Mono, monospace')
        .attr('font-size', 13)
        .attr('font-weight', 600)
        .attr('fill', '#ffffff');

      enter
        .append('text')
        .attr('class', 'item-kind')
        .attr('x', itemWidth - 10)
        .attr('y', slotHeight / 2 + 4)
        .attr('text-anchor', 'end')
        .attr('font-family', 'JetBrains Mono, monospace')
        .attr('font-size', 9)
        .attr('fill', 'rgba(255,255,255,0.72)');

      // MERGE (Enter + Update)
      const merged = enter.merge(selection);

      merged
        .transition()
        .duration(360)
        .ease(d3.easeCubicOut)
        .attr('transform', (_, i) => `translate(${itemX}, ${itemY(i)})`)
        .style('opacity', 1);

      merged
        .select<SVGRectElement>('rect.item-rect')
        .attr('width', itemWidth)
        .attr('fill', (d) => itemFill(d.kind))
        .attr('stroke', (d) => (d.id === peekPulseId ? colors.peekStroke : 'rgba(255,255,255,0.16)'))
        .attr('stroke-width', (d) => (d.id === peekPulseId ? 3 : 1.2));

      merged.select<SVGTextElement>('text.item-index').text((_, i) => `[${i}]`);
      merged
        .select<SVGTextElement>('text.item-value')
        .attr('x', itemWidth / 2)
        .text((d) => d.label);
      merged
        .select<SVGTextElement>('text.item-kind')
        .attr('x', itemWidth - 10)
        .text((d) => d.kind.toUpperCase());

      // 3. TOP Pointer Arrow
      const pointerLayer = root.select<SVGGElement>('g.layer-pointer');
      const hasTop = items.length > 0;
      const topY = hasTop ? itemY(items.length - 1) + slotHeight / 2 : boxBottom - 20;
      const pointerX = boxX + boxWidth + 14;

      let pointerGroup = pointerLayer.select<SVGGElement>('g.top-pointer');
      if (pointerGroup.empty()) {
        pointerGroup = pointerLayer.append('g').attr('class', 'top-pointer');
        pointerGroup
          .append('path')
          .attr('d', 'M 24 0 L 0 0 M 6 -5 L 0 0 L 6 5')
          .attr('fill', 'none')
          .attr('stroke', colors.pointerColor)
          .attr('stroke-width', 2.2)
          .attr('stroke-linecap', 'round')
          .attr('stroke-linejoin', 'round');

        pointerGroup
          .append('text')
          .attr('x', 30)
          .attr('y', 4)
          .attr('font-family', 'JetBrains Mono, monospace')
          .attr('font-size', 11)
          .attr('font-weight', 700)
          .attr('fill', colors.pointerColor)
          .text('TOP');
      }

      pointerGroup
        .transition()
        .duration(340)
        .ease(d3.easeCubicOut)
        .attr('transform', `translate(${pointerX}, ${topY})`)
        .style('opacity', hasTop ? 1 : 0);

      // 4. Contiguous Backing Array Strip at Bottom
      const memLayer = root.select<SVGGElement>('g.layer-memory');
      memLayer.selectAll('*').remove();

      const memY = boxBottom + 36;
      if (stageHeight > memY + 34) {
        const totalSlots = Math.max(simulatedCapacity, items.length, 4);
        const cellW = Math.min(54, Math.floor((size.width - 64) / totalSlots));
        const stripW = totalSlots * cellW;
        const startX = (size.width - stripW) / 2;

        memLayer
          .append('text')
          .attr('x', size.width / 2)
          .attr('y', memY - 10)
          .attr('text-anchor', 'middle')
          .attr('fill', colors.textMuted)
          .attr('font-family', 'JetBrains Mono, monospace')
          .attr('font-size', 10)
          .text(`V8 Backing FixedArray (length=${items.length}, capacity≈${totalSlots})`);

        for (let i = 0; i < totalSlots; i++) {
          const item = items[i];
          const cx = startX + i * cellW;
          memLayer
            .append('rect')
            .attr('x', cx)
            .attr('y', memY)
            .attr('width', cellW - 4)
            .attr('height', 26)
            .attr('rx', 4)
            .attr('fill', item ? itemFill(item.kind) : 'transparent')
            .attr('fill-opacity', item ? 0.25 : 0)
            .attr('stroke', item ? itemFill(item.kind) : colors.slotBorder)
            .attr('stroke-dasharray', item ? null : '3 2')
            .attr('stroke-width', 1.2);

          memLayer
            .append('text')
            .attr('x', cx + (cellW - 4) / 2)
            .attr('y', memY + 16)
            .attr('text-anchor', 'middle')
            .attr('fill', item ? colors.textPrimary : colors.textMuted)
            .attr('font-family', 'JetBrains Mono, monospace')
            .attr('font-size', 10)
            .text(item ? item.label : 'slack');
        }
      }
    },
    [items, peekPulseId, simulatedCapacity, theme],
  );

  const v8KindBadgeVariant =
    elementsKind === 'PACKED_SMI_ELEMENTS'
      ? 'success'
      : elementsKind === 'PACKED_DOUBLE_ELEMENTS'
        ? 'warning'
        : 'danger';

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handlePush();
          }}
          className="flex items-center gap-2"
        >
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={locale === 'fa' ? 'مقدار (مثلاً 40 یا "str")' : 'Value (e.g. 40, 3.14, "v8")'}
            className="w-40 font-mono text-xs"
            dir="ltr"
          />
          <Button type="submit" size="sm">
            <ArrowDownToLine className="h-3.5 w-3.5" />
            Push
          </Button>
        </form>

        <Button variant="secondary" size="sm" onClick={handlePop}>
          <ArrowUpFromLine className="h-3.5 w-3.5" />
          Pop
        </Button>

        <Button variant="outline" size="sm" onClick={handlePeek}>
          <Eye className="h-3.5 w-3.5" />
          Peek
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePush('3.14')}
          title="Push a float to observe PACKED_DOUBLE transition"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          {locale === 'fa' ? 'تست Float' : 'Push 3.14'}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePush('obj')}
          title="Push a string to observe PACKED_ELEMENTS transition"
        >
          <Sparkles className="h-3.5 w-3.5 text-purple-400" />
          {locale === 'fa' ? 'تست String' : 'Push "obj"'}
        </Button>

        <Button variant="ghost" size="sm" onClick={handleClear} className="ms-auto">
          <RotateCcw className="h-3.5 w-3.5" />
          {locale === 'fa' ? 'ریست' : 'Clear'}
        </Button>
      </div>

      {/* Live V8 State Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/70 bg-muted/40 px-3 py-2 text-xs">
        <div className="flex items-center gap-2">
          <Cpu className="h-3.5 w-3.5 text-primary" />
          <span className="text-muted-foreground">
            {locale === 'fa' ? 'وضعیت داخلی V8:' : 'Live V8 Elements Kind:'}
          </span>
          <Badge variant={v8KindBadgeVariant} className="font-mono text-[11px]" dir="ltr">
            {elementsKind}
          </Badge>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground" dir="ltr">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-xs bg-blue-500" /> SMI
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" /> DOUBLE
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-xs bg-purple-500" /> OBJECT
          </span>
        </div>
      </div>

      {/* D3 Animated Stage */}
      <D3Stage minHeight={470} onRender={renderD3} />
    </div>
  );
}
