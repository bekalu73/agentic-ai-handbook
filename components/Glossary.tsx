'use client';

import { useState } from 'react';
import { GlossaryTerm } from '@/data/types';
import { BookOpen, ChevronDown, ChevronUp, Search as SearchIcon } from 'lucide-react';

interface GlossaryProps {
  terms: GlossaryTerm[];
}

export function Glossary({ terms }: GlossaryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = terms.filter(term =>
    term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    term.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedTerms = [...filteredTerms].sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="rounded-3xl border-2 border-stone-900 dark:border-stone-700 bg-white dark:bg-stone-900 comic-box overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-5 bg-amber-50 dark:bg-stone-900 hover:bg-orange-100/50 dark:hover:bg-stone-800 transition-colors"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center comic-box-sm">
            <BookOpen className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="text-left">
            <h3 className="font-heading font-extrabold text-lg text-stone-900 dark:text-stone-100">
              Lesson Glossary Index
            </h3>
            <p className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
              {terms.length} Key Terms
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-6 h-6 text-stone-900 dark:text-stone-100 stroke-[3]" />
        ) : (
          <ChevronDown className="w-6 h-6 text-stone-900 dark:text-stone-100 stroke-[3]" />
        )}
      </button>

      {isExpanded && (
        <div className="p-5 border-t-2 border-stone-900 dark:border-stone-800 bg-white dark:bg-stone-900">
          <div className="relative mb-4">
            <SearchIcon className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search glossary terms..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-amber-50/50 dark:bg-stone-800 border-2 border-stone-900 dark:border-stone-700 text-stone-900 dark:text-stone-100 placeholder-stone-400 text-sm font-medium outline-none focus:border-orange-500"
            />
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {sortedTerms.map((term, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-amber-50/40 dark:bg-stone-800/60 border-2 border-stone-800/20 dark:border-stone-700"
              >
                <dt className="font-heading font-bold text-stone-900 dark:text-amber-400 text-base">
                  {term.term}
                </dt>
                <dd className="mt-1 text-sm font-medium text-stone-700 dark:text-stone-300 leading-relaxed">
                  {term.definition}
                </dd>
              </div>
            ))}
            {sortedTerms.length === 0 && (
              <p className="text-sm font-bold text-stone-500 text-center py-6">
                No terms found matching &ldquo;{searchTerm}&rdquo;
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}