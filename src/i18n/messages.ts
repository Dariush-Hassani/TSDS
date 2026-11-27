import type { Locale } from '@/core/types';

export const messages = {
  en: {
    brandTagline: 'TypeScript & V8 Data Structures Handbook',
    heroBadge: 'Interactive D3 Schematics · Pure TS · V8 Internals',
    heroTitle: 'Master Data Structures in TypeScript & V8',
    heroSubtitle:
      'From theoretical Big-O to real V8 memory layouts, hidden classes, cache locality, and production frontend patterns.',
    searchPlaceholder: 'Search structures, V8 concepts (e.g. stack, SMI, zero-copy)...',
    allCategories: 'All Categories',
    readyOnly: 'Implemented',
    plannedBadge: 'Planned',
    readyBadge: 'Interactive',
    exploreStructure: 'Explore',
    comingSoonNote: 'Reviewed & built step-by-step in upcoming phases',
    backToGallery: 'All Structures',
    tabs: {
      schematic: 'Schematic',
      theory: 'Theory & V8',
      source: 'Source Code',
      pitfalls: 'Pitfalls & Tips',
      examples: 'Real-World',
    },
    operationLog: {
      title: 'Operation Log',
      empty: 'Trigger an operation on the left to inspect its Big-O complexity and deterministic cost.',
      clear: 'Clear',
      bigO: 'Complexity',
      cost: 'Cost',
    },
    benchmark: {
      title: 'Live Web Worker Benchmark',
      subtitle: 'Runs in an isolated Web Worker with JIT warmup — real execution time without timer noise.',
      run: 'Run Benchmark',
      running: 'Running in Worker...',
      iterations: 'ops',
      totalTime: 'Total',
      throughput: 'Throughput',
      perOp: 'Avg / op',
    },
    source: {
      pureBadge: 'Pure TypeScript · Zero UI / D3 Dependencies',
      copy: 'Copy Code',
      copied: 'Copied',
      singleSourceNote:
        'Imported directly via Vite ?raw from the exact implementation file tested by Vitest and executed in the visualizer.',
    },
    theme: {
      light: 'Switch to light theme',
      dark: 'Switch to dark theme',
    },
    locale: {
      switchLabel: 'فارسی',
    },
    stats: {
      implemented: 'Implemented',
      planned: 'In Roadmap',
      categories: 'Categories',
    },
    noSearchResults: 'No data structures matched your search.',
    resetFilters: 'Reset filters',
    notFoundTitle: 'Structure not found',
    notFoundDesc: 'The requested data structure profile does not exist or is not implemented yet.',
  },
  fa: {
    brandTagline: 'مرجع تعاملی ساختمان‌داده‌ها در TypeScript و V8',
    heroBadge: 'شماتیک تعاملی D3 · تایپ‌اسکریپت خالص · پشت‌پرده V8',
    heroTitle: 'تسلط کامل بر ساختمان‌داده‌ها در TypeScript و V8',
    heroSubtitle:
      'از تئوری و Big-O تا واقعیت حافظه در موتور V8، کلاس‌های پنهان، Cache Locality و الگوهای واقعی پروداکشن فرانت‌اند.',
    searchPlaceholder: 'جست‌وجوی ساختمان‌داده یا مفاهیم V8 (مثلاً stack، SMI، zero-copy)...',
    allCategories: 'همه دسته‌ها',
    readyOnly: 'پیاده‌سازی‌شده',
    plannedBadge: 'در نقشه راه',
    readyBadge: 'تعاملی',
    exploreStructure: 'مشاهده پروفایل',
    comingSoonNote: 'در فازهای بعدی پس از مرور عمیق پیاده‌سازی می‌شود',
    backToGallery: 'بازگشت به گالری',
    tabs: {
      schematic: 'شماتیک',
      theory: 'تئوری و V8',
      source: 'سورس کد',
      pitfalls: 'تله‌ها و نکات',
      examples: 'مثال‌های واقعی',
    },
    operationLog: {
      title: 'لاگ عملیات',
      empty: 'یک عملیات اجرا کنید تا Big-O و هزینه‌ی واقعی آن اینجا ثبت شود.',
      clear: 'پاک‌سازی',
      bigO: 'پیچیدگی',
      cost: 'هزینه',
    },
    benchmark: {
      title: 'بنچمارک واقعی روی Web Worker',
      subtitle: 'اجرا در Web Worker ایزوله با JIT Warmup — زمان واقعی بدون نویز تایمر مرورگر.',
      run: 'اجرای بنچمارک',
      running: 'در حال اجرا در Worker...',
      iterations: 'عملیات',
      totalTime: 'زمان کل',
      throughput: 'سرعت اجرا',
      perOp: 'میانگین هر عملیات',
    },
    source: {
      pureBadge: 'Pure TypeScript · بدون هیچ وابستگی به UI یا D3',
      copy: 'کپی کد',
      copied: 'کپی شد',
      singleSourceNote:
        'این کد مستقیماً با Vite ?raw از همان فایل اصلی ایمپورت شده که با Vitest تست می‌شود و در ویژوالایزر اجرا می‌گردد.',
    },
    theme: {
      light: 'تغییر به تم روشن',
      dark: 'تغییر به تم تیره',
    },
    locale: {
      switchLabel: 'EN',
    },
    stats: {
      implemented: 'پیاده‌سازی‌شده',
      planned: 'در نقشه راه',
      categories: 'دسته‌بندی',
    },
    noSearchResults: 'ساختمان‌داده‌ای مطابق جست‌وجوی شما پیدا نشد.',
    resetFilters: 'پاک کردن فیلترها',
    notFoundTitle: 'پروفایل پیدا نشد',
    notFoundDesc: 'ساختمان‌داده‌ی موردنظر وجود ندارد یا هنوز در فاز فعلی پیاده‌سازی نشده است.',
  },
} as const satisfies Record<Locale, unknown>;

export type Messages = (typeof messages)[Locale];
