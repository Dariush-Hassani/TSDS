import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Cpu, Search, Sparkles } from 'lucide-react';
import type { CategoryId, StructureProfile } from '@/core/types';
import { categories } from '@/registry/categories';
import { structures } from '@/registry';
import { useI18n } from '@/i18n/I18nContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { StructureThumbnail } from './StructureThumbnail';
import { cn } from '@/lib/utils';

export function GalleryPage() {
  const { t, dir, localize } = useI18n();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [readyOnly, setReadyOnly] = useState(false);

  const readyCount = useMemo(
    () => structures.filter((s) => s.status === 'ready').length,
    [],
  );
  const plannedCount = structures.length - readyCount;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return structures.filter((item) => {
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) return false;
      if (readyOnly && item.status !== 'ready') return false;
      if (!q) return true;
      const haystack = [
        item.title.en,
        item.title.fa,
        item.shortDescription.en,
        item.shortDescription.fa,
        item.v8Focus.en,
        item.v8Focus.fa,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory, readyOnly]);

  const grouped = useMemo(() => {
    return [...categories]
      .sort((a, b) => a.order - b.order)
      .map((cat) => ({
        category: cat,
        items: filtered.filter((s) => s.categoryId === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [filtered]);

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative max-w-3xl space-y-4">
          <Badge variant="default" className="gap-1.5 px-3 py-1 font-mono text-xs">
            <Sparkles className="h-3.5 w-3.5" />
            {t.heroBadge}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.heroTitle}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-6 pt-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-bold text-primary">{readyCount}</span>
              <span className="text-muted-foreground">{t.stats.implemented}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-bold text-foreground">{plannedCount}</span>
              <span className="text-muted-foreground">{t.stats.planned}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-bold text-foreground">
                {categories.length}
              </span>
              <span className="text-muted-foreground">{t.stats.categories}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="mt-8 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="ps-9"
            />
          </div>
          <Button
            variant={readyOnly ? 'default' : 'outline'}
            size="sm"
            onClick={() => setReadyOnly((v) => !v)}
            className="shrink-0"
          >
            {t.readyOnly} ({readyCount})
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={selectedCategory === 'all' ? 'default' : 'secondary'}
            onClick={() => setSelectedCategory('all')}
          >
            {t.allCategories}
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              size="sm"
              variant={selectedCategory === cat.id ? 'default' : 'secondary'}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {localize(cat.title)}
            </Button>
          ))}
        </div>
      </section>

      {/* Category Sections */}
      {grouped.length === 0 ? (
        <div className="mt-14 flex flex-col items-center justify-center rounded-xl border border-dashed border-border p-12 text-center">
          <p className="text-muted-foreground">{t.noSearchResults}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setReadyOnly(false);
            }}
          >
            {t.resetFilters}
          </Button>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {grouped.map(({ category, items }) => (
            <section key={category.id} className="space-y-4">
              <div className="flex flex-col gap-1 border-b border-border pb-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-foreground">
                    {localize(category.title)}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {localize(category.description)}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {items.length} {items.length === 1 ? 'variant' : 'variants'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <StructureCard key={item.id} item={item} ArrowIcon={ArrowIcon} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function StructureCard({
  item,
  ArrowIcon,
}: {
  item: StructureProfile;
  ArrowIcon: typeof ArrowRight;
}) {
  const { t, localize } = useI18n();
  const isReady = item.status === 'ready';

  const cardInner = (
    <Card
      className={cn(
        'group flex h-full flex-col overflow-hidden transition-all duration-200',
        isReady
          ? 'hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md'
          : 'opacity-70 border-dashed',
      )}
    >
      <div className="relative h-28 w-full border-b border-border/70 bg-muted/35 p-2">
        <StructureThumbnail kind={item.thumbnailKind} />
        <div className="absolute end-3 top-2.5">
          <Badge variant={isReady ? 'success' : 'secondary'}>
            {isReady ? t.readyBadge : t.plannedBadge}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between gap-2">
          <span>{localize(item.title)}</span>
          {isReady && (
            <ArrowIcon className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
          )}
        </CardTitle>
        <CardDescription className="line-clamp-2 text-xs leading-relaxed">
          {localize(item.shortDescription)}
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-auto space-y-3 pt-0">
        <div className="flex items-start gap-1.5 rounded-md bg-muted/50 px-2.5 py-2 text-xs text-muted-foreground">
          <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{localize(item.v8Focus)}</span>
        </div>

        <div className="flex flex-wrap gap-1.5" dir="ltr">
          {item.complexitySummary.slice(0, 3).map((m) => (
            <Badge
              key={m.operation}
              variant={
                m.tier === 'constant'
                  ? 'success'
                  : m.tier === 'amortized'
                    ? 'info'
                    : m.tier === 'linear'
                      ? 'warning'
                      : 'secondary'
              }
              className="font-mono text-[11px]"
            >
              {m.operation}: {m.notation}
            </Badge>
          ))}
        </div>

        {!isReady && (
          <p className="text-[11px] text-muted-foreground/80">{t.comingSoonNote}</p>
        )}
      </CardContent>
    </Card>
  );

  if (!isReady) {
    return <div>{cardInner}</div>;
  }

  return (
    <Link to={`/${item.categoryId}/${item.id}/schematic`} className="block h-full">
      {cardInner}
    </Link>
  );
}
