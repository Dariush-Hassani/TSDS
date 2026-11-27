import { useEffect, useState } from 'react';
import { Check, Copy, FileCode2, ShieldCheck } from 'lucide-react';
import { createHighlighterCore, type HighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import langTypeScript from 'shiki/langs/typescript.mjs';
import themeDark from 'shiki/themes/github-dark-default.mjs';
import themeLight from 'shiki/themes/github-light-default.mjs';
import { useTheme } from '@/theme/ThemeContext';
import { useI18n } from '@/i18n/I18nContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

let highlighterPromise: Promise<HighlighterCore> | null = null;

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [themeDark, themeLight],
      langs: [langTypeScript],
      engine: createJavaScriptRegexEngine(),
    });
  }
  return highlighterPromise;
}

interface ShikiCodeViewerProps {
  code: string;
  filename: string;
}

export function ShikiCodeViewer({ code, filename }: ShikiCodeViewerProps) {
  const { theme } = useTheme();
  const { t } = useI18n();
  const [html, setHtml] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    getHighlighter()
      .then((highlighter) => {
        if (!active) return;
        const rendered = highlighter.codeToHtml(code, {
          lang: 'typescript',
          theme: theme === 'dark' ? 'github-dark-default' : 'github-light-default',
        });
        setHtml(rendered);
      })
      .catch(() => {
        if (active) setHtml('');
      });

    return () => {
      active = false;
    };
  }, [code, theme]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard might be blocked in non-HTTPS contexts
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-muted/35 px-4 py-2.5 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>{t.source.singleSourceNote}</span>
        </div>
        <Badge variant="success" className="font-mono text-[11px]">
          {t.source.pureBadge}
        </Badge>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div
          className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5"
          dir="ltr"
        >
          <div className="flex items-center gap-2 font-mono text-xs text-foreground">
            <FileCode2 className="h-4 w-4 text-primary" />
            <span>{filename}</span>
          </div>

          <Button variant="outline" size="sm" onClick={handleCopy} className="h-7 gap-1.5 text-xs">
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                {t.source.copied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.source.copy}
              </>
            )}
          </Button>
        </div>

        <div className="shiki-wrapper bg-card">
          {html ? (
            <div dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <pre className="p-5 font-mono text-xs leading-relaxed text-foreground" dir="ltr">
              <code>{code}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
