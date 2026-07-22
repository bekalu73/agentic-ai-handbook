'use client';

import { useState, ReactNode } from 'react';
import { ChevronDown, ChevronUp, Lightbulb, AlertTriangle, Info, Star } from 'lucide-react';
import clsx from 'clsx';

type CalloutType = 'tip' | 'warning' | 'info' | 'key';

interface ExpandableCalloutProps {
  type: CalloutType;
  title: string;
  children: ReactNode;
}

const icons = {
  tip: Lightbulb,
  warning: AlertTriangle,
  info: Info,
  key: Star,
};

const styles = {
  tip: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-950 dark:text-emerald-200',
  warning: 'bg-amber-100 dark:bg-amber-950/40 border-amber-500 text-amber-950 dark:text-amber-200',
  info: 'bg-sky-50 dark:bg-sky-950/40 border-sky-600 text-sky-950 dark:text-sky-200',
  key: 'bg-orange-100 dark:bg-orange-950/40 border-orange-600 text-orange-950 dark:text-orange-200',
};

const iconStyles = {
  tip: 'bg-emerald-500 text-white',
  warning: 'bg-amber-500 text-white',
  info: 'bg-sky-500 text-white',
  key: 'bg-orange-500 text-white',
};

export function ExpandableCallout({ type, title, children }: ExpandableCalloutProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = icons[type];

  return (
    <div className={clsx('rounded-2xl border-2 comic-box-sm overflow-hidden my-4 transition-all', styles[type])}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3.5 p-4 text-left font-heading font-extrabold hover:opacity-95 transition-opacity"
      >
        <div className={clsx('w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 border border-stone-900', iconStyles[type])}>
          <Icon className="w-4 h-4 stroke-[3]" />
        </div>
        <span className="flex-1 text-base sm:text-lg tracking-wide">{title}</span>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 flex-shrink-0 stroke-[3]" />
        ) : (
          <ChevronDown className="w-5 h-5 flex-shrink-0 stroke-[3]" />
        )}
      </button>

      {isExpanded && (
        <div className="px-5 pb-5 pt-1 border-t-2 border-stone-900/10 dark:border-stone-100/10">
          <div className="pl-2 font-medium leading-relaxed">{children}</div>
        </div>
      )}
    </div>
  );
}