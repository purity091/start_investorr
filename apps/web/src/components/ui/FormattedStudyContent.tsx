import React, { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, Copy, Check, Eye, FileText, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';

export interface FormattedStudyContentProps {
  content?: string | null;
  className?: string;
  showControls?: boolean;
  compact?: boolean;
  emptyMessage?: string;
}

/**
 * Sanitizes and extracts clean text from LLM JSON responses or raw strings
 */
export function sanitizeLLMText(raw?: string | null): string {
  if (!raw || typeof raw !== 'string') return '';

  let cleaned = raw.trim();

  // 1. Remove Markdown code block wrappers if present (e.g. ```json ... ``` or ```markdown ... ```)
  if (cleaned.startsWith('```')) {
    cleaned = cleaned
      .replace(/^```[a-zA-Z]*\n?/, '')
      .replace(/\n?```$/, '')
      .trim();
  }

  // 2. Try JSON parsing if string starts with { or [
  if ((cleaned.startsWith('{') && cleaned.endsWith('}')) || (cleaned.startsWith('[') && cleaned.endsWith(']'))) {
    try {
      const parsed = JSON.parse(cleaned);
      if (parsed && typeof parsed === 'object') {
        // If it's a structured response with known keys
        if ('answer' in parsed && typeof parsed.answer === 'string') {
          let text = parsed.answer;
          if (Array.isArray(parsed.key_metrics) && parsed.key_metrics.length > 0) {
            text += '\n\n### أهم المؤشرات:\n' + parsed.key_metrics.map((m: string) => `- ${m}`).join('\n');
          }
          if ('recommendation' in parsed && parsed.recommendation) {
            text += '\n\n> **التوصية:** ' + parsed.recommendation;
          }
          return text;
        }

        // If it's a general JSON object with key-value pairs
        if (!Array.isArray(parsed)) {
          const parts: string[] = [];
          for (const [key, val] of Object.entries(parsed)) {
            if (!val) continue;
            const formattedKey = key
              .replace(/_/g, ' ')
              .replace(/\b\w/g, (l) => l.toUpperCase());

            if (typeof val === 'string') {
              parts.push(`### ${formattedKey}\n${val}`);
            } else if (Array.isArray(val)) {
              parts.push(`### ${formattedKey}\n` + val.map((v) => `- ${v}`).join('\n'));
            } else if (typeof val === 'object') {
              parts.push(`### ${formattedKey}\n` + JSON.stringify(val, null, 2));
            }
          }
          if (parts.length > 0) return parts.join('\n\n');
        }
      }
    } catch {
      // Not valid JSON, proceed as standard string
    }
  }

  // 3. Fix unescaped newlines (\n string literal to real newline)
  if (cleaned.includes('\\n')) {
    cleaned = cleaned.replace(/\\n/g, '\n');
  }

  // 4. Fix escaped quotes (\" to ")
  if (cleaned.includes('\\"')) {
    cleaned = cleaned.replace(/\\"/g, '"');
  }

  // 5. Intelligent paragraph breakdown for long unformatted text block
  if (!cleaned.includes('\n\n') && cleaned.length > 180) {
    // Break before bullet-like prefixes if pasted on single line
    cleaned = cleaned.replace(/(\s)([-*•]|(?:\d+\.))\s+/g, '\n\n$2 ');

    // Break before common Arabic topic starters after period or colon
    cleaned = cleaned.replace(/(\.|\:\s)\s+(?=(الشركاء|الشريك|العملاء|المنتج|المستهدف|الخدمات|أولاً|ثانياً|ثالثاً|رابعاً|خامساً|كما|ومن|وبذلك|الأولوية|إضافة|أيضاً|تنبيه|توصية|الهدف|النقطة|أهم|تتكون|ينبغي))/g, '$1\n\n');

    // If still no double newlines, break after periods followed by space and Arabic sentence
    if (!cleaned.includes('\n\n')) {
      cleaned = cleaned.replace(/\.\s+(?=[\u0600-\u06FF\w])/g, '.\n\n');
    }
  }

  return cleaned;
}

/**
 * Parses inline markdown formatting (bold **, italic *, badges) into React elements
 */
function renderInlineMarkdown(text: string): React.ReactNode[] {
  // Regex to split bold **text** or __text__
  const parts = text.split(/(\*\*.*?\*\*|__.*?__|`.*?`)/g);

  return parts.map((part, i) => {
    if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('__') && part.endsWith('__'))) {
      const boldText = part.slice(2, -2);
      return (
        <strong key={i} className="font-black text-foreground bg-primary/5 px-1 rounded">
          {boldText}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      const codeText = part.slice(1, -1);
      return (
        <code key={i} className="font-mono text-xs px-1.5 py-0.5 rounded bg-muted text-primary font-bold">
          {codeText}
        </code>
      );
    }
    return part;
  });
}

/**
 * Renders parsed Markdown blocks in clean, high-readability RTL typography
 */
function MarkdownBlockRenderer({ block, compact }: { block: string; compact?: boolean }) {
  const trimmed = block.trim();
  if (!trimmed) return null;

  // 1. Headers (# H1, ## H2, ### H3, #### H4)
  if (trimmed.startsWith('#')) {
    const level = trimmed.match(/^#+/)?.[0].length || 1;
    const headerText = trimmed.replace(/^#+\s*/, '');

    if (level === 1) {
      return (
        <h2 className="text-base sm:text-lg font-black text-foreground border-b border-primary/20 pb-1.5 mt-4 mb-2 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-primary rounded-full inline-block shrink-0" />
          <span>{renderInlineMarkdown(headerText)}</span>
        </h2>
      );
    }
    if (level === 2) {
      return (
        <h3 className="text-sm sm:text-base font-extrabold text-foreground mt-3 mb-1.5 flex items-center gap-2">
          <span className="w-1 h-3.5 bg-emerald-500 rounded-full inline-block shrink-0" />
          <span>{renderInlineMarkdown(headerText)}</span>
        </h3>
      );
    }
    return (
      <h4 className="text-xs sm:text-sm font-bold text-primary mt-2.5 mb-1 flex items-center gap-1.5">
        <span>•</span>
        <span>{renderInlineMarkdown(headerText)}</span>
      </h4>
    );
  }

  // 2. Blockquote (> text)
  if (trimmed.startsWith('>')) {
    const quoteText = trimmed.replace(/^>\s*/, '');
    return (
      <blockquote className="p-3 my-2.5 rounded-xl bg-primary/5 border-r-4 border-primary text-xs sm:text-sm font-medium text-foreground leading-relaxed shadow-2xs">
        {renderInlineMarkdown(quoteText)}
      </blockquote>
    );
  }

  // 3. Bullet lists (- item or * item)
  if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
    const items = trimmed.split(/\n(?=[-*\s])/).map((item) => item.replace(/^[-*]\s*/, '').trim());

    return (
      <ul className={cn("space-y-1.5 my-2 text-right", compact ? "text-xs" : "text-xs sm:text-sm")}>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-foreground/90 font-medium leading-relaxed">
            <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 mt-1" />
            <div className="flex-1">{renderInlineMarkdown(item)}</div>
          </li>
        ))}
      </ul>
    );
  }

  // 4. Numbered lists (1. item)
  if (/^\d+\.\s/.test(trimmed)) {
    const items = trimmed.split(/\n(?=\d+\.\s)/).map((item) => item.replace(/^\d+\.\s*/, '').trim());

    return (
      <ol className={cn("space-y-1.5 my-2 text-right list-none", compact ? "text-xs" : "text-xs sm:text-sm")}>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-foreground/90 font-medium leading-relaxed">
            <span className="flex size-4 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-black shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <div className="flex-1">{renderInlineMarkdown(item)}</div>
          </li>
        ))}
      </ol>
    );
  }

  // 5. Table (| Col 1 | Col 2 |)
  if (trimmed.startsWith('|') && trimmed.includes('\n')) {
    const lines = trimmed.split('\n').filter((l) => l.trim().startsWith('|'));
    if (lines.length >= 2) {
      const parseRow = (line: string) =>
        line
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());

      const headers = parseRow(lines[0]);
      // Skip separator line (line 1 with ---)
      const dataRows = lines.slice(2).map(parseRow);

      return (
        <div className="my-3 overflow-x-auto rounded-xl border-0 shadow-2xs bg-card">
          <table className="w-full text-right text-xs border-collapse">
            <thead className="bg-muted/60 font-black text-foreground border-b border-border/40">
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} className="p-2.5 text-right font-extrabold">
                    {renderInlineMarkdown(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {dataRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-muted/20">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-2.5 font-medium text-foreground/90">
                      {renderInlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }

  // 6. Regular Paragraph (with topic colon highlight if present)
  const hasTopicColon = /^([^:\n]{3,45}:)\s*([\s\S]+)/.exec(trimmed);
  if (hasTopicColon) {
    const [, label, rest] = hasTopicColon;
    return (
      <div className={cn("my-2 p-2.5 rounded-lg bg-muted/20 text-foreground/90 font-medium border-r-2 border-primary/50 text-right space-y-1", compact ? "text-xs leading-5" : "text-xs sm:text-sm leading-relaxed")}>
        <div className="font-bold text-primary text-[11px] sm:text-xs border-b border-border/30 pb-0.5 mb-1 flex items-center gap-1">
          <CheckCircle2 className="size-3 text-emerald-500 shrink-0" />
          <span>{renderInlineMarkdown(label)}</span>
        </div>
        <div>{renderInlineMarkdown(rest)}</div>
      </div>
    );
  }

  return (
    <p className={cn("my-2 leading-relaxed text-foreground/90 whitespace-pre-wrap font-medium text-right", compact ? "text-xs leading-5" : "text-xs sm:text-sm leading-relaxed")}>
      {renderInlineMarkdown(trimmed)}
    </p>
  );
}

export function FormattedStudyContent({
  content,
  className,
  showControls = false,
  compact = false,
  emptyMessage = 'لم يتم إدخال بيانات بعد',
}: FormattedStudyContentProps) {
  const [viewMode, setViewMode] = useState<'formatted' | 'raw'>('formatted');
  const [copied, setCopied] = useState(false);

  const sanitized = useMemo(() => sanitizeLLMText(content), [content]);

  const blocks = useMemo(() => {
    if (!sanitized) return [];
    // Split text by double linebreaks into logical blocks
    return sanitized
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
  }, [sanitized]);

  if (!sanitized) {
    return (
      <div className={cn("text-muted-foreground text-xs font-medium italic p-2", className)}>
        {emptyMessage}
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sanitized);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cn("space-y-3 dir-rtl text-right font-sans", className)}>
      
      {/* Optional Top Controls Bar */}
      {showControls && (
        <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-2 mb-2">
          <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setViewMode('formatted')}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer border-0",
                viewMode === 'formatted' ? "bg-primary text-primary-foreground shadow-2xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Sparkles className="size-3.5" />
              <span>معاينة منسقة</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('raw')}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer border-0",
                viewMode === 'raw' ? "bg-primary text-primary-foreground shadow-2xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <FileText className="size-3.5" />
              <span>النص الأصلي</span>
            </button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleCopy}
            className="text-xs font-bold gap-1 text-muted-foreground hover:text-foreground h-7"
          >
            {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
          </Button>
        </div>
      )}

      {/* Main Render Area */}
      {viewMode === 'raw' ? (
        <div className="p-3.5 rounded-2xl bg-muted/40 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground border-0">
          {sanitized}
        </div>
      ) : (
        <div className="space-y-2">
          {blocks.map((block, idx) => (
            <MarkdownBlockRenderer key={idx} block={block} compact={compact} />
          ))}
        </div>
      )}
    </div>
  );
}
