import { Link, useNavigate, useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { TabKey } from '@/core/types';
import { getCategoryById, getStructureById } from '@/registry';
import { useI18n } from '@/i18n/I18nContext';
import { useOperationLog } from '@/engine/logger/useOperationLog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OperationLogPanel } from '@/components/schematic/OperationLogPanel';
import { BenchmarkPanel } from '@/components/schematic/BenchmarkPanel';
import { ShikiCodeViewer } from '@/components/code/ShikiCodeViewer';
import { mdxComponents } from '@/components/mdx/MdxComponents';

const VALID_TABS: TabKey[] = ['schematic', 'theory', 'source', 'pitfalls', 'examples'];

export function ProfilePage() {
  const { categoryId, structureId, tab } = useParams<{
    categoryId: string;
    structureId: string;
    tab?: string;
  }>();
  const navigate = useNavigate();
  const { t, dir, locale, localize } = useI18n();
  const { entries, pushLog, clearLog } = useOperationLog();

  const structure = structureId ? getStructureById(structureId) : undefined;
  const category = structure ? getCategoryById(structure.categoryId) : undefined;

  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  if (!structure || structure.status !== 'ready') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">{t.notFoundTitle}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.notFoundDesc}</p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/">
            <BackIcon className="h-4 w-4" />
            {t.backToGallery}
          </Link>
        </Button>
      </div>
    );
  }

  const activeTab: TabKey = VALID_TABS.includes(tab as TabKey) ? (tab as TabKey) : 'schematic';

  const handleTabChange = (next: string) => {
    navigate(`/${categoryId ?? structure.categoryId}/${structure.id}/${next}`, { replace: true });
  };

  const Visualizer = structure.Visualizer;
  const TheoryDoc = structure.docs?.theory[locale];
  const PitfallsDoc = structure.docs?.pitfalls[locale];
  const ExamplesDoc = structure.docs?.examples[locale];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <BackIcon className="h-3.5 w-3.5" />
          {t.backToGallery}
        </Link>
        {category && (
          <>
            <span>/</span>
            <span>{localize(category.title)}</span>
          </>
        )}
        <span>/</span>
        <span className="font-medium text-foreground">{localize(structure.title)}</span>
      </div>

      {/* Header */}
      <header className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {category && <Badge variant="secondary">{localize(category.title)}</Badge>}
              <Badge variant="default" className="gap-1">
                <Cpu className="h-3 w-3" />
                {localize(structure.v8Focus)}
              </Badge>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {localize(structure.title)}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {localize(structure.shortDescription)}
            </p>
          </div>

          <div className="flex flex-wrap gap-2" dir="ltr">
            {structure.complexitySummary.map((m) => (
              <div
                key={m.operation}
                className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-center"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {m.operation}
                </div>
                <div className="font-mono text-sm font-bold text-primary">{m.notation}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 5-Tab Shell */}
      <Tabs value={activeTab} onValueChange={handleTabChange} className="mt-6" dir={dir}>
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 p-1.5">
          <TabsTrigger value="schematic" className="flex-1 sm:flex-none">
            <Layers className="h-4 w-4" />
            {t.tabs.schematic}
          </TabsTrigger>
          <TabsTrigger value="theory" className="flex-1 sm:flex-none">
            <BookOpen className="h-4 w-4" />
            {t.tabs.theory}
          </TabsTrigger>
          <TabsTrigger value="source" className="flex-1 sm:flex-none">
            <Code2 className="h-4 w-4" />
            {t.tabs.source}
          </TabsTrigger>
          <TabsTrigger value="pitfalls" className="flex-1 sm:flex-none">
            <AlertTriangle className="h-4 w-4" />
            {t.tabs.pitfalls}
          </TabsTrigger>
          <TabsTrigger value="examples" className="flex-1 sm:flex-none">
            <Sparkles className="h-4 w-4" />
            {t.tabs.examples}
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Interactive D3 Schematic + Operation Log + Worker Benchmark */}
        <TabsContent value="schematic" className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {Visualizer && <Visualizer onLog={pushLog} onClearLog={clearLog} />}
            </div>
            <div className="lg:col-span-4">
              <OperationLogPanel entries={entries} onClear={clearLog} />
            </div>
          </div>

          {structure.benchmarks && structure.benchmarks.length > 0 && (
            <BenchmarkPanel scenarios={structure.benchmarks} />
          )}
        </TabsContent>

        {/* Tab 2: Theory & V8 */}
        <TabsContent value="theory">
          <article className="mdx-content rounded-2xl border border-border bg-card p-6 sm:p-8">
            <MDXProvider components={mdxComponents}>
              {TheoryDoc && <TheoryDoc />}
            </MDXProvider>
          </article>
        </TabsContent>

        {/* Tab 3: Pure TS Source Code */}
        <TabsContent value="source">
          {structure.sourceCode && (
            <ShikiCodeViewer
              code={structure.sourceCode}
              filename={structure.sourceFilename ?? 'implementation.ts'}
            />
          )}
        </TabsContent>

        {/* Tab 4: Pitfalls, Tips & Best Practices */}
        <TabsContent value="pitfalls">
          <article className="mdx-content rounded-2xl border border-border bg-card p-6 sm:p-8">
            <MDXProvider components={mdxComponents}>
              {PitfallsDoc && <PitfallsDoc />}
            </MDXProvider>
          </article>
        </TabsContent>

        {/* Tab 5: Real-World Examples */}
        <TabsContent value="examples">
          <article className="mdx-content rounded-2xl border border-border bg-card p-6 sm:p-8">
            <MDXProvider components={mdxComponents}>
              {ExamplesDoc && <ExamplesDoc />}
            </MDXProvider>
          </article>
        </TabsContent>
      </Tabs>
    </div>
  );
}
