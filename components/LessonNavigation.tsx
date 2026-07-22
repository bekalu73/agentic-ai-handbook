'use client';

import Link from 'next/link';
import { lessons } from '@/data/lessons';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface LessonNavigationProps {
  currentSlug: string;
}

export function LessonNavigation({ currentSlug }: LessonNavigationProps) {
  const currentIndex = lessons.findIndex(l => l.slug === currentSlug);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  return (
    <div className="flex items-center justify-between gap-4 mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800">
      {prevLesson ? (
        <Link
          href={`/lessons/${prevLesson.slug}`}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex-1 group"
        >
          <ChevronLeft className="w-5 h-5 text-zinc-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors" />
          <div className="text-left">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Previous</p>
            <p className="font-medium text-zinc-900 dark:text-white text-sm">{prevLesson.title}</p>
          </div>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {nextLesson ? (
        <Link
          href={`/lessons/${nextLesson.slug}`}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex-1 group text-right justify-end"
        >
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Next</p>
            <p className="font-medium text-zinc-900 dark:text-white text-sm">{nextLesson.title}</p>
          </div>
          <ChevronRight className="w-5 h-5 text-zinc-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors" />
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  );
}