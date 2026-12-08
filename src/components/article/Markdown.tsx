import type { ReactNode } from 'react';
import Link from 'next/link';

// Renders the small Markdown subset used by articles: ## and ### headings, paragraphs,
// "- " bullet lists, "1. " numbered lists, **bold** and [text](url) links. Kept tiny on purpose:
// article bodies are written by us, not by visitors, so there's nothing to sanitise.

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) {
      parts.push(<strong key={match.index} className="font-semibold text-ink">{match[1]}</strong>);
    } else {
      const [label, href] = [match[2], match[3]];
      const className = 'font-medium text-ember-strong underline underline-offset-4 hover:text-ink';
      parts.push(
        href.startsWith('/') ? (
          <Link key={match.index} href={href} className={className}>{label}</Link>
        ) : (
          <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
        ),
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

type Block =
  | { kind: 'h2' | 'h3' | 'p'; text: string }
  | { kind: 'ul' | 'ol'; items: string[] };

function parse(source: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of source.trim().split(/\n\s*\n/)) {
    const lines = chunk.split('\n').map((line) => line.trim()).filter(Boolean);
    if (lines.length === 0) continue;
    if (lines[0].startsWith('### ')) blocks.push({ kind: 'h3', text: lines[0].slice(4) });
    else if (lines[0].startsWith('## ')) blocks.push({ kind: 'h2', text: lines[0].slice(3) });
    else if (lines.every((line) => line.startsWith('- '))) blocks.push({ kind: 'ul', items: lines.map((l) => l.slice(2)) });
    else if (lines.every((line) => /^\d+\.\s/.test(line))) {
      blocks.push({ kind: 'ol', items: lines.map((l) => l.replace(/^\d+\.\s/, '')) });
    } else blocks.push({ kind: 'p', text: lines.join(' ') });
  }
  return blocks;
}

export function Markdown({ source }: { source: string }) {
  return (
    <div className="space-y-6 text-lg leading-relaxed text-body">
      {parse(source).map((block, i) => {
        const key = `${block.kind}-${i}`;
        switch (block.kind) {
          case 'h2':
            return <h2 key={key} className="pt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{inline(block.text)}</h2>;
          case 'h3':
            return <h3 key={key} className="pt-2 font-display text-xl font-semibold text-ink">{inline(block.text)}</h3>;
          case 'ul':
            return (
              <ul key={key} className="list-disc space-y-3 pl-6 marker:text-ember">
                {block.items.map((item) => <li key={item}>{inline(item)}</li>)}
              </ul>
            );
          case 'ol':
            return (
              <ol key={key} className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-ember-strong">
                {block.items.map((item) => <li key={item}>{inline(item)}</li>)}
              </ol>
            );
          default:
            return <p key={key}>{inline(block.text)}</p>;
        }
      })}
    </div>
  );
}
