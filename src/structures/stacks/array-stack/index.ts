import type { StructureProfile } from '@/core/types';
import sourceCode from './implementation.ts?raw';
import { ArrayStackVisualizer } from './visualizer';
import TheoryEn from './theory.en.mdx';
import TheoryFa from './theory.fa.mdx';
import PitfallsEn from './pitfalls.en.mdx';
import PitfallsFa from './pitfalls.fa.mdx';
import ExamplesEn from './examples.en.mdx';
import ExamplesFa from './examples.fa.mdx';

export const arrayStackProfile: StructureProfile = {
  id: 'array-stack',
  categoryId: 'stacks',
  status: 'ready',
  title: {
    en: 'Array-backed Stack',
    fa: 'پشته مبتنی بر آرایه (Array-backed Stack)',
  },
  shortDescription: {
    en: 'Contiguous LIFO stack operating at the JS Array tail with O(1) push/pop, cache locality, and V8 Elements Kind awareness.',
    fa: 'پشته‌ی LIFO با حافظه‌ی پیوسته روی انتهای آرایه؛ عملیات push/pop با پیچیدگی O(1)، کش‌لوکالیتی بالا و تحلیل V8.',
  },
  tags: ['stack', 'lifo', 'array', 'smi', 'fixedarray', 'undo-redo', 'call-stack'],
  v8Focus: {
    en: 'V8 FixedArray tail growth (~1.5x) & Elements Kinds lattice',
    fa: 'رشد انتهای FixedArray در V8 (~1.5x) و زنجیره‌ی Elements Kinds',
  },
  complexitySummary: [
    { operation: 'push', notation: 'O(1)*', tier: 'amortized' },
    { operation: 'pop', notation: 'O(1)', tier: 'constant' },
    { operation: 'peek', notation: 'O(1)', tier: 'constant' },
    { operation: 'space', notation: 'O(n)', tier: 'linear' },
  ],
  thumbnailKind: 'stack-array',
  sourceCode,
  sourceFilename: 'src/structures/stacks/array-stack/implementation.ts',
  Visualizer: ArrayStackVisualizer,
  docs: {
    theory: {
      en: TheoryEn,
      fa: TheoryFa,
    },
    pitfalls: {
      en: PitfallsEn,
      fa: PitfallsFa,
    },
    examples: {
      en: ExamplesEn,
      fa: ExamplesFa,
    },
  },
  benchmarks: [
    {
      id: 'array-stack-push-pop-smi',
      title: {
        en: 'Monomorphic SMI Push + Pop',
        fa: 'Push و Pop همگن (SMI)',
      },
      description: {
        en: 'Pure 31-bit integers keep V8 in PACKED_SMI_ELEMENTS with zero object boxing.',
        fa: 'اعداد صحیح کوچک باعث می‌شوند V8 در حالت سریع PACKED_SMI_ELEMENTS بماند.',
      },
      iterations: 200_000,
    },
    {
      id: 'array-stack-push-only-growth',
      title: {
        en: 'Continuous Push (Amortized Resize)',
        fa: 'Push پیوسته (تست Resize)',
      },
      description: {
        en: 'Measures amortized O(1) throughput including internal V8 FixedArray reallocations.',
        fa: 'اندازه‌گیری سرعت واقعی با احتساب تخصیص‌های مجدد FixedArray در V8.',
      },
      iterations: 200_000,
    },
    {
      id: 'array-stack-mixed-types-deopt',
      title: {
        en: 'Mixed Types (PACKED_ELEMENTS)',
        fa: 'تایپ‌های ترکیبی (تغییر Elements Kind)',
      },
      description: {
        en: 'Alternating numbers and strings forces PACKED_ELEMENTS — compare with pure SMI.',
        fa: 'ترکیب عدد و رشته باعث تغییر به PACKED_ELEMENTS می‌شود — با حالت SMI مقایسه کنید.',
      },
      iterations: 200_000,
    },
  ],
};
