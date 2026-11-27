import type { CategoryMeta } from '@/core/types';

export const categories: CategoryMeta[] = [
  {
    id: 'stacks',
    order: 1,
    title: {
      en: 'Stacks',
      fa: 'پشته‌ها (Stacks)',
    },
    description: {
      en: 'LIFO structures powering call stacks, undo/redo engines, parsers, and iterative tree traversals.',
      fa: 'ساختارهای LIFO؛ پایه‌ی Call Stack، موتورهای Undo/Redo، پارسرها و پیمایش‌های غیربازگشتی.',
    },
  },
  {
    id: 'arrays',
    order: 2,
    title: {
      en: 'Arrays & Typed Buffers',
      fa: 'آرایه‌ها و بافرهای بایتی',
    },
    description: {
      en: 'Contiguous memory, V8 Elements Kinds transitions, amortized resizing, and zero-copy ArrayBuffers.',
      fa: 'حافظه‌ی پیوسته، تغییر وضعیت Elements Kinds در V8، رشد دو برابری و انتقال Zero-Copy با ArrayBuffer.',
    },
  },
  {
    id: 'queues',
    order: 3,
    title: {
      en: 'Queues & Deques',
      fa: 'صف‌ها و دِک‌ها (Queues & Deques)',
    },
    description: {
      en: 'FIFO pipelines, avoiding Array.shift() O(n) traps, Ring Buffers, and double-ended queues.',
      fa: 'جریان‌های FIFO، فرار از تله‌ی O(n) در Array.shift()، بافرهای حلقوی (Ring Buffer) و Deque.',
    },
  },
  {
    id: 'linked-lists',
    order: 4,
    title: {
      en: 'Linked Lists',
      fa: 'لیست‌های پیوندی (Linked Lists)',
    },
    description: {
      en: 'Pointer-linked nodes from Singly/Doubly to Hybrid Indexed Lists (DLL + Map) for O(1) mid-list edits.',
      fa: 'از لیست پیوندی ساده و دوطرفه تا مدل هیبریدی (DLL + Map) برای درج و حذف O(1) در وسط لیست با ID.',
    },
  },
  {
    id: 'hash-tables',
    order: 5,
    title: {
      en: 'Hash Tables & Built-ins',
      fa: 'جداول درهم‌سازی و ساختارهای بومی JS',
    },
    description: {
      en: 'Chaining, Open Addressing, rehashing, V8 Hidden Classes (Shapes) vs Map/Set, and WeakMap GC.',
      fa: 'مدیریت برخورد (Chaining / Probing)، Rehashing، مقایسه‌ی Object و Map در V8 و مدیریت GC در WeakMap.',
    },
  },
];
