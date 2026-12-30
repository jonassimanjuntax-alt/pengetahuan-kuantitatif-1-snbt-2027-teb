import katex from 'katex';
import { Fragment } from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

interface TextSegment {
  type: 'text' | 'inline-math' | 'display-math';
  value: string;
}

function parseMathSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let cursor = 0;

  while (cursor < input.length) {
    const nextDisplay = input.indexOf('$$', cursor);
    const nextInline = input.indexOf('$', cursor);

    if (nextDisplay !== -1 && (nextInline === -1 || nextDisplay <= nextInline)) {
      if (nextDisplay > cursor) {
        segments.push({ type: 'text', value: input.slice(cursor, nextDisplay) });
      }
      const endDisplay = input.indexOf('$$', nextDisplay + 2);
      if (endDisplay === -1) {
        segments.push({ type: 'text', value: input.slice(nextDisplay) });
        break;
      }
      segments.push({
        type: 'display-math',
        value: input.slice(nextDisplay + 2, endDisplay).trim(),
      });
      cursor = endDisplay + 2;
      continue;
    }

    if (nextInline !== -1) {
      if (nextInline > cursor) {
        segments.push({ type: 'text', value: input.slice(cursor, nextInline) });
      }
      const endInline = input.indexOf('$', nextInline + 1);
      if (endInline === -1) {
        segments.push({ type: 'text', value: input.slice(nextInline) });
        break;
      }
      segments.push({
        type: 'inline-math',
        value: input.slice(nextInline + 1, endInline).trim(),
      });
      cursor = endInline + 1;
      continue;
    }

    segments.push({ type: 'text', value: input.slice(cursor) });
    break;
  }

  return segments;
}

function renderBoldAndBreaks(text: string, keyPrefix: string) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const boldParts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <Fragment key={`${keyPrefix}-l-${lineIdx}`}>
        {lineIdx > 0 && <br />}
        {boldParts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={`${keyPrefix}-b-${lineIdx}-${partIdx}`} className="font-semibold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <Fragment key={`${keyPrefix}-t-${lineIdx}-${partIdx}`}>{part}</Fragment>;
        })}
      </Fragment>
    );
  });
}

function renderKatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return latex;
  }
}

export function MathText({ text, className = '' }: MathTextProps) {
  const segments = parseMathSegments(text);

  return (
    <span className={`math-prose ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.type === 'display-math') {
          const html = renderKatex(seg.value, true);
          return (
            <span
              key={idx}
              className="block my-3 overflow-x-auto text-center"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        if (seg.type === 'inline-math') {
          const html = renderKatex(seg.value, false);
          return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <Fragment key={idx}>{renderBoldAndBreaks(seg.value, `s-${idx}`)}</Fragment>;
      })}
    </span>
  );
}
