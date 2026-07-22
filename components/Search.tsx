'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search as SearchIcon, X } from 'lucide-react';
import { lessons, categories } from '@/data/lessons';

export function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof lessons>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const filtered = lessons.filter(lesson =>
      lesson.title.toLowerCase().includes(lowerQuery) ||
      lesson.description.toLowerCase().includes(lowerQuery) ||
      lesson.sections.some(section =>
        section.title.toLowerCase().includes(lowerQuery) ||
        section.content.toLowerCase().includes(lowerQuery)
      )
    );
    setResults(filtered);
  }, [query]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.name || categoryId;
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-900 hover:bg-orange-50 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 font-heading font-bold text-sm border-2 border-stone-900/20 dark:border-stone-700 transition-all hover:border-orange-500"
      >
        <SearchIcon className="w-4 h-4 text-orange-500 stroke-[3]" />
        <span className="hidden sm:inline">Search Textbook...</span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-bold bg-amber-200 dark:bg-stone-800 text-stone-900 dark:text-amber-300 rounded-lg border border-stone-900 dark:border-stone-600">
          ⌘K
        </kbd>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <div
            className="fixed inset-0 bg-stone-950/70 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative w-full max-w-xl mx-4 bg-white dark:bg-stone-900 rounded-3xl comic-box overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b-2 border-stone-900 dark:border-stone-800 bg-amber-50/50 dark:bg-stone-900">
              <SearchIcon className="w-5 h-5 text-orange-500 stroke-[3]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lessons, topics, concepts..."
                className="flex-1 bg-transparent outline-none font-heading font-bold text-stone-900 dark:text-stone-100 placeholder-stone-400 text-base"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-orange-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300"
              >
                <X className="w-5 h-5 stroke-[3]" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {query.length < 2 ? (
                <div className="px-4 py-10 text-center text-stone-500">
                  <p className="font-heading font-bold text-base text-stone-700 dark:text-stone-300">Type at least 2 characters</p>
                  <p className="text-xs font-medium mt-1 text-stone-400">Search through all textbook modules and sections</p>
                </div>
              ) : results.length === 0 ? (
                <div className="px-4 py-10 text-center text-stone-500">
                  <p className="font-heading font-bold text-base text-stone-700 dark:text-stone-300">No matches found for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs font-medium mt-1 text-stone-400">Try searching for concepts like &quot;Agents&quot; or &quot;Vector Databases&quot;</p>
                </div>
              ) : (
                <div className="space-y-1 py-1">
                  {results.map((lesson) => (
                    <Link
                      key={lesson.slug}
                      href={`/lessons/${lesson.slug}`}
                      onClick={() => {
                        setIsOpen(false);
                        setQuery('');
                      }}
                      className="block px-4 py-3 rounded-2xl hover:bg-orange-50 dark:hover:bg-stone-800 border border-transparent hover:border-orange-500/30 transition-all"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-md bg-orange-500 text-white font-heading font-bold text-[10px] uppercase tracking-wider">
                          {getCategoryName(lesson.category)}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-base text-stone-900 dark:text-stone-100">
                        {lesson.title}
                      </h3>
                      <p className="text-xs font-medium text-stone-600 dark:text-stone-400 line-clamp-1 mt-0.5">
                        {lesson.description}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}