import type { StructureProfile } from '@/core/types';

/**
 * Planned roadmap entries shown in the gallery so the full handbook architecture
 * is visible upfront while each DS is reviewed & implemented phase-by-phase.
 */
export const plannedStructures: StructureProfile[] = [
  {
    id: 'linked-stack',
    categoryId: 'stacks',
    status: 'planned',
    title: { en: 'Linked-List Stack', fa: 'پشته مبتنی بر لیست پیوندی' },
    shortDescription: {
      en: 'Strict worst-case O(1) push/pop without resize spikes — contrasted against ArrayStack cache locality.',
      fa: 'عملیات O(1) قطعی بدون جهش Resize — در مقایسه با کش‌لوکالیتی آرایه.',
    },
    tags: ['stack', 'linked-list', 'gc', 'cache-locality'],
    v8Focus: {
      en: 'Per-node HeapObject overhead & pointer chasing vs FixedArray',
      fa: 'سربار تخصیص هر نود در Heap و Pointer Chasing در برابر آرایه',
    },
    complexitySummary: [
      { operation: 'push', notation: 'O(1)', tier: 'constant' },
      { operation: 'pop', notation: 'O(1)', tier: 'constant' },
      { operation: 'peek', notation: 'O(1)', tier: 'constant' },
    ],
    thumbnailKind: 'stack-linked',
  },
  {
    id: 'js-array',
    categoryId: 'arrays',
    status: 'planned',
    title: { en: 'Standard JS Array (V8)', fa: 'آرایه‌ی استاندارد JS در V8' },
    shortDescription: {
      en: 'Interactive simulator for V8 Elements Kinds: PACKED_SMI → DOUBLE → ELEMENTS → HOLEY → DICTIONARY.',
      fa: 'شبیه‌ساز تعاملی Elements Kinds در V8 و اثر حفره‌ها (Holes) و delete روی پرفورمنس.',
    },
    tags: ['array', 'v8', 'elements-kinds', 'smi', 'holey', 'dictionary'],
    v8Focus: {
      en: 'Elements Kinds lattice & irreversible deoptimization paths',
      fa: 'زنجیره‌ی Elements Kinds و مسیرهای برگشت‌ناپذیر Deoptimization',
    },
    complexitySummary: [
      { operation: 'access', notation: 'O(1)', tier: 'constant' },
      { operation: 'push', notation: 'O(1)*', tier: 'amortized' },
      { operation: 'shift', notation: 'O(n)', tier: 'linear' },
    ],
    thumbnailKind: 'array-js',
  },
  {
    id: 'typed-array',
    categoryId: 'arrays',
    status: 'planned',
    title: { en: 'TypedArray & ArrayBuffer', fa: 'TypedArray و ArrayBuffer' },
    shortDescription: {
      en: 'True contiguous raw byte buffers for zero-copy Web Worker transfers, binary protocols, and WebGPU.',
      fa: 'حافظه‌ی پیوسته‌ی واقعی بایتی برای انتقال Zero-Copy به Web Worker و ارسال مستقیم به GPU.',
    },
    tags: ['typedarray', 'arraybuffer', 'zero-copy', 'worker', 'gpu', 'binary'],
    v8Focus: {
      en: 'Off-heap backing store, zero-copy Transferable & no GC scanning',
      fa: 'ذخیره‌سازی خارج از هِیپ، انتقال Zero-Copy و بدون سربار اسکن GC',
    },
    complexitySummary: [
      { operation: 'read/write', notation: 'O(1)', tier: 'constant' },
      { operation: 'transfer', notation: 'O(1)', tier: 'constant' },
      { operation: 'resize', notation: 'O(n)', tier: 'linear' },
    ],
    thumbnailKind: 'array-typed',
  },
  {
    id: 'dynamic-array',
    categoryId: 'arrays',
    status: 'planned',
    title: { en: 'Dynamic Array (Manual Resize)', fa: 'آرایه‌ی پویا (مدیریت دستی ظرفیت)' },
    shortDescription: {
      en: 'Visualizing fixed-capacity allocation, 2x growth reallocation, and why append is amortized O(1).',
      fa: 'نمایش انیمیشنی تخصیص ظرفیت ثابت، کپی دو برابری و دلیل Amortized O(1) بودن append.',
    },
    tags: ['array', 'dynamic', 'amortized', 'resize', 'capacity'],
    v8Focus: {
      en: 'Geometric growth factors & backing buffer reallocation cost',
      fa: 'ضریب رشد هندسی و هزینه‌ی تخصیص مجدد بافر پشت‌پرده',
    },
    complexitySummary: [
      { operation: 'append', notation: 'O(1)*', tier: 'amortized' },
      { operation: 'get/set', notation: 'O(1)', tier: 'constant' },
      { operation: 'insertAt', notation: 'O(n)', tier: 'linear' },
    ],
    thumbnailKind: 'array-dynamic',
  },
  {
    id: 'naive-array-queue',
    categoryId: 'queues',
    status: 'planned',
    title: { en: 'Naive Array Queue (Anti-Pattern)', fa: 'صف ساده با Array.shift (ضدالگو)' },
    shortDescription: {
      en: 'Why using Array.prototype.shift() for a queue degrades into O(n) per dequeue at scale.',
      fa: 'چرا استفاده از Array.shift() برای صف در مقیاس بالا به گلوگاه O(n) تبدیل می‌شود.',
    },
    tags: ['queue', 'shift', 'anti-pattern', 'performance'],
    v8Focus: {
      en: 'Memmove / element shifting cost in V8 on every shift()',
      fa: 'هزینه‌ی جابه‌جایی کل عناصر آرایه در هر بار فراخوانی shift()',
    },
    complexitySummary: [
      { operation: 'enqueue', notation: 'O(1)*', tier: 'amortized' },
      { operation: 'dequeue', notation: 'O(n)', tier: 'linear' },
    ],
    thumbnailKind: 'queue-naive',
  },
  {
    id: 'circular-buffer',
    categoryId: 'queues',
    status: 'planned',
    title: { en: 'Circular Buffer (Ring Buffer)', fa: 'بافر حلقوی (Ring Buffer)' },
    shortDescription: {
      en: 'Zero-allocation O(1) FIFO queue using modulo / bitmask head & tail pointers over a fixed ring.',
      fa: 'صف FIFO با پیچیدگی O(1) واقعی و بدون تخصیص اضافه با پوینترهای چرخشی head و tail.',
    },
    tags: ['queue', 'ring-buffer', 'circular', 'bitmask', 'streaming'],
    v8Focus: {
      en: 'Power-of-two bitmask wrap `(i + 1) & mask` & GC-free slot reuse',
      fa: 'محاسبه‌ی سریع با Bitmask و استفاده‌ی مجدد از حافظه بدون فشار روی GC',
    },
    complexitySummary: [
      { operation: 'enqueue', notation: 'O(1)', tier: 'constant' },
      { operation: 'dequeue', notation: 'O(1)', tier: 'constant' },
      { operation: 'peek', notation: 'O(1)', tier: 'constant' },
    ],
    thumbnailKind: 'queue-ring',
  },
  {
    id: 'singly-linked-list',
    categoryId: 'linked-lists',
    status: 'planned',
    title: { en: 'Singly Linked List', fa: 'لیست پیوندی یک‌طرفه' },
    shortDescription: {
      en: 'Forward-linked nodes with O(1) head insertion, pointer mechanics, and React Fiber traversal inspiration.',
      fa: 'نودهای متصل با پوینتر next، درج O(1) در ابتدا و الهام‌گیری در پیمایش React Fiber.',
    },
    tags: ['linked-list', 'singly', 'pointers', 'react-fiber'],
    v8Focus: {
      en: 'Monomorphic Node Hidden Class & heap pointer chasing',
      fa: 'ثابت نگه داشتن Hidden Class نودها و اثر Pointer Chasing روی CPU Cache',
    },
    complexitySummary: [
      { operation: 'prepend', notation: 'O(1)', tier: 'constant' },
      { operation: 'search', notation: 'O(n)', tier: 'linear' },
    ],
    thumbnailKind: 'linked-singly',
  },
  {
    id: 'doubly-linked-list',
    categoryId: 'linked-lists',
    status: 'planned',
    title: { en: 'Doubly Linked List', fa: 'لیست پیوندی دوطرفه' },
    shortDescription: {
      en: 'Bidirectional prev/next pointers enabling O(1) removal given a direct node reference.',
      fa: 'پوینترهای دوطرفه‌ی prev و next برای حذف O(1) هنگام داشتن رفرنس نود.',
    },
    tags: ['linked-list', 'doubly', 'deque', 'pointers'],
    v8Focus: {
      en: 'Extra pointer field cost & avoiding circular leaks during cleanup',
      fa: 'هزینه‌ی فیلد پوینتر اضافه و مدیریت پاک‌سازی رفرنس‌های چرخه‌ای',
    },
    complexitySummary: [
      { operation: 'prepend/append', notation: 'O(1)', tier: 'constant' },
      { operation: 'remove(node)', notation: 'O(1)', tier: 'constant' },
    ],
    thumbnailKind: 'linked-doubly',
  },
  {
    id: 'indexed-linked-list',
    categoryId: 'linked-lists',
    status: 'planned',
    title: { en: 'Indexed Linked List (DLL + Map)', fa: 'لیست پیوندی ایندکس‌شده (DLL + Map)' },
    shortDescription: {
      en: 'Hybrid Doubly Linked List + HashMap enabling O(1) lookup, middle insert, and delete by ID — the core of LRU Cache.',
      fa: 'ترکیب لیست پیوندی دوطرفه و هش‌مپ برای دسترسی، درج و حذف وسط لیست در O(1) با ID — هسته‌ی LRU Cache.',
    },
    tags: ['linked-list', 'hashmap', 'lru', 'o1-middle-insert', 'hybrid'],
    v8Focus: {
      en: 'Combining V8 Map O(1) lookup with O(1) pointer splice for LRU',
      fa: 'ترکیب جست‌وجوی O(1) در Map با جابه‌جایی پوینتری O(1) برای LRU Cache',
    },
    complexitySummary: [
      { operation: 'get(id)', notation: 'O(1)', tier: 'constant' },
      { operation: 'insertAfter(id)', notation: 'O(1)', tier: 'constant' },
      { operation: 'delete(id)', notation: 'O(1)', tier: 'constant' },
    ],
    thumbnailKind: 'linked-indexed',
  },
  {
    id: 'hash-table-chaining',
    categoryId: 'hash-tables',
    status: 'planned',
    title: { en: 'Hash Table — Separate Chaining', fa: 'جدول هش — Separate Chaining' },
    shortDescription: {
      en: 'Custom hash function, bucket array, collision chains, load factor threshold, and live rehashing.',
      fa: 'تابع هش، آرایه‌ی سطل‌ها (Buckets)، مدیریت برخورد با زنجیره و انیمیشن Rehashing.',
    },
    tags: ['hash-table', 'chaining', 'collision', 'rehash', 'load-factor'],
    v8Focus: {
      en: 'Load factor tuning & hash distribution quality',
      fa: 'تنظیم Load Factor و کیفیت توزیع تابع هش',
    },
    complexitySummary: [
      { operation: 'get/set', notation: 'O(1)*', tier: 'amortized' },
      { operation: 'delete', notation: 'O(1)*', tier: 'amortized' },
      { operation: 'rehash', notation: 'O(n)', tier: 'linear' },
    ],
    thumbnailKind: 'hash-chaining',
  },
  {
    id: 'js-object-vs-map',
    categoryId: 'hash-tables',
    status: 'planned',
    title: { en: 'JS Object vs Map vs Set (V8)', fa: 'مقایسه‌ی Object، Map و Set در V8' },
    shortDescription: {
      en: 'Why dynamic delete breaks V8 Hidden Classes (Shapes) into Dictionary Mode, and when Map wins.',
      fa: 'چرا delete روی Object باعث خروج از Hidden Classes و رفتن به Dictionary Mode می‌شود و کی Map برنده است.',
    },
    tags: ['object', 'map', 'set', 'hidden-classes', 'shapes', 'dictionary-mode', 'v8'],
    v8Focus: {
      en: 'V8 Shapes / Inline Caches vs Deterministic Hash Tables (OrderedHashMap)',
      fa: 'مقایسه‌ی Shapes و Inline Cache با OrderedHashMap در V8',
    },
    complexitySummary: [
      { operation: 'Map.get/set', notation: 'O(1)', tier: 'constant' },
      { operation: 'Map.delete', notation: 'O(1)', tier: 'constant' },
      { operation: 'Set.has', notation: 'O(1)', tier: 'constant' },
    ],
    thumbnailKind: 'hash-map-object',
  },
];
