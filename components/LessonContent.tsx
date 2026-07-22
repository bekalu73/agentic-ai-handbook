'use client';

import { ReactNode } from 'react';
import { MermaidDiagram } from './MermaidDiagram';

interface LessonContentProps {
  content: string;
}

export function LessonContent({ content }: LessonContentProps) {
  const renderContent = (text: string): ReactNode[] => {
    const lines = text.split('\n');
    const elements: ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Check for mermaid code blocks
      if (line.trim().startsWith('```mermaid')) {
        const mermaidLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          mermaidLines.push(lines[i]);
          i++;
        }
        elements.push(
          <div key={`mermaid-box-${elements.length}`} className="my-6 p-4 rounded-2xl bg-amber-50/50 dark:bg-stone-950 border-2 border-stone-900 dark:border-stone-700 shadow-[3px_3px_0px_#f97316] overflow-x-auto">
            <MermaidDiagram
              key={`mermaid-${elements.length}`}
              chart={mermaidLines.join('\n')}
            />
          </div>
        );
        i++;
        continue;
      }

      // Check for regular code blocks
      if (line.trim().startsWith('```')) {
        const codeLines: string[] = [];
        const language = line.trim().slice(3);
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        elements.push(
          <div key={`code-container-${elements.length}`} className="my-6 rounded-2xl border-2 border-stone-900 dark:border-stone-700 bg-stone-950 overflow-hidden shadow-[4px_4px_0px_#ea580c]">
            <div className="flex items-center justify-between px-4 py-2 bg-stone-900 border-b-2 border-stone-800 text-xs font-heading font-bold text-amber-400">
              <span className="uppercase">{language || 'code'}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" />
            </div>
            <pre className="p-4 text-amber-100 overflow-x-auto text-sm font-mono leading-relaxed">
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>
        );
        i++;
        continue;
      }

      // Check for table
      if (line.includes('|') && line.trim().startsWith('|')) {
        const tableLines: string[] = [];
        while (i < lines.length && lines[i].includes('|') && lines[i].trim().startsWith('|')) {
          tableLines.push(lines[i]);
          i++;
        }
        elements.push(renderTable(tableLines, `table-${elements.length}`));
        continue;
      }

      // Empty line
      if (line.trim() === '') {
        i++;
        continue;
      }

      // Heading
      if (line.startsWith('**') && line.endsWith('**')) {
        elements.push(
          <h3
            key={`heading-${elements.length}`}
            className="text-xl sm:text-2xl font-heading font-extrabold text-stone-900 dark:text-amber-400 mt-8 mb-4 flex items-center gap-2"
          >
            <span className="w-3 h-3 rounded-full bg-orange-500 inline-block border border-stone-900" />
            {line.slice(2, -2)}
          </h3>
        );
        i++;
        continue;
      }

      // List items
      if (line.trim().startsWith('- ')) {
        const listItems: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('- ')) {
          listItems.push(lines[i].trim().slice(2));
          i++;
        }
        elements.push(
          <ul
            key={`list-${elements.length}`}
            className="space-y-2.5 my-5 text-stone-800 dark:text-stone-200 font-medium"
          >
            {listItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0 mt-2.5 border border-stone-900" />
                <span className="flex-1">{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Numbered list
      if (/^\d+\.\s/.test(line.trim())) {
        const listItems: string[] = [];
        while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
          listItems.push(lines[i].trim().replace(/^\d+\.\s/, ''));
          i++;
        }
        elements.push(
          <ol
            key={`olist-${elements.length}`}
            className="space-y-2.5 my-5 text-stone-800 dark:text-stone-200 font-medium"
          >
            {listItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="px-2 py-0.5 rounded-lg bg-orange-500 text-white font-heading font-bold text-xs border border-stone-900 flex-shrink-0">
                  {idx + 1}
                </span>
                <span className="flex-1 mt-0.5">{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ol>
        );
        continue;
      }

      // Regular paragraph
      elements.push(
        <p
          key={`p-${elements.length}`}
          className="text-stone-800 dark:text-stone-200 leading-relaxed my-4 text-base sm:text-lg"
        >
          {renderInlineFormatting(line)}
        </p>
      );
      i++;
    }

    return elements;
  };

  const renderInlineFormatting = (text: string): ReactNode => {
    // Handle bold text
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-heading font-bold text-orange-600 dark:text-amber-400">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  const renderTable = (lines: string[], key: string): ReactNode => {
    const dataLines = lines.filter(line => !line.match(/^\|[\s-]+\|$/));

    if (dataLines.length === 0) return null;

    const headers = dataLines[0]
      .split('|')
      .filter(cell => cell.trim() !== '')
      .map(cell => cell.trim());

    const rows = dataLines.slice(1).map(line =>
      line
        .split('|')
        .filter(cell => cell.trim() !== '')
        .map(cell => cell.trim())
    );

    return (
      <div key={key} className="overflow-x-auto my-6 p-1">
        <table className="w-full border-collapse rounded-2xl overflow-hidden border-2 border-stone-900 dark:border-stone-700 shadow-[3px_3px_0px_#f97316]">
          <thead>
            <tr className="bg-orange-500 text-white font-heading font-bold">
              {headers.map((header, i) => (
                <th
                  key={i}
                  className="px-4 py-3 text-left border-b-2 border-stone-900"
                >
                  {renderInlineFormatting(header)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-stone-900 divide-y-2 divide-stone-200 dark:divide-stone-800">
            {rows.map((row, i) => (
              <tr
                key={i}
                className="hover:bg-orange-50 dark:hover:bg-stone-800 transition-colors"
              >
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="px-4 py-3 font-medium text-stone-800 dark:text-stone-200"
                  >
                    {renderInlineFormatting(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return <div className="lesson-content space-y-2">{renderContent(content)}</div>;
}