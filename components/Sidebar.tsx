'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { categories, lessons } from '@/data/lessons';
import { ChevronDown, ChevronRight, Menu, X, Sparkles } from 'lucide-react';
import clsx from 'clsx';

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['foundations']);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2.5 rounded-xl bg-orange-500 text-white font-bold comic-box lg:hidden hover:bg-orange-600 active:scale-95 transition-all"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          'fixed top-0 left-0 z-40 h-full w-72 bg-amber-50/90 dark:bg-stone-950/95 border-r-4 border-orange-600/30 dark:border-orange-500/30 overflow-y-auto transition-transform duration-300 backdrop-blur-md',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="p-6">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3.5 mb-8" onClick={() => setIsOpen(false)}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white comic-box group-hover:rotate-6 transition-transform">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-stone-900 dark:text-amber-400 tracking-wide">
                Agentic AI
              </h1>
              <p className="text-xs font-bold text-orange-600 dark:text-orange-400 tracking-wider uppercase">
                Interactive Textbook
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="space-y-2.5">
            {categories.map((category) => {
              const isExpanded = expandedCategories.includes(category.id);
              const hasActiveLesson = category.lessons.some(
                lessonSlug => pathname === `/lessons/${lessonSlug}`
              );

              return (
                <div key={category.id} className="space-y-1">
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className={clsx(
                      'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-heading font-semibold text-sm text-left transition-all border-2',
                      hasActiveLesson
                        ? 'bg-orange-500 text-white border-stone-900 dark:border-orange-300 shadow-[3px_3px_0px_#1c1917]'
                        : 'bg-white dark:bg-stone-900 border-stone-800/20 dark:border-stone-800 hover:border-orange-500 text-stone-800 dark:text-stone-200 hover:bg-orange-50 dark:hover:bg-stone-800/80'
                    )}
                  >
                    <span className="text-xl flex-shrink-0">{category.icon}</span>
                    <span className="flex-1">{category.name}</span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <ChevronRight className="w-4 h-4 stroke-[3]" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="ml-5 pl-3 border-l-2 border-orange-400/40 dark:border-orange-500/30 space-y-1 mt-1">
                      {category.lessons.map((lessonSlug) => {
                        const lesson = lessons.find(l => l.slug === lessonSlug);
                        if (!lesson) return null;

                        const isActive = pathname === `/lessons/${lessonSlug}`;

                        return (
                          <Link
                            key={lessonSlug}
                            href={`/lessons/${lessonSlug}`}
                            onClick={() => setIsOpen(false)}
                            className={clsx(
                              'block px-3 py-2 rounded-lg text-sm font-medium transition-all border',
                              isActive
                                ? 'bg-amber-400 dark:bg-orange-600 text-stone-950 font-bold border-stone-900 dark:border-amber-300 shadow-[2px_2px_0px_#1c1917]'
                                : 'border-transparent text-stone-700 dark:text-stone-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-100/50 dark:hover:bg-stone-900'
                            )}
                          >
                            {lesson.title}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}