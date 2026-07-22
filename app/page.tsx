import Link from 'next/link';
import { categories, lessons } from '@/data/lessons';
import { ArrowRight, BookOpen, Zap, Target, Sparkles, Flame, Rocket } from 'lucide-react';

export default function Home() {
  const totalLessons = lessons.length;

  return (
    <div className="min-h-[calc(100vh-57px)] pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative p-8 sm:p-12 rounded-3xl bg-white dark:bg-stone-900 comic-box comic-halftone text-center overflow-hidden">
            
            {/* Top Comic Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500 text-white text-xs font-bold uppercase tracking-wider comic-badge mb-6 animate-bounce">
              <Zap className="w-4 h-4 stroke-[3]" />
              Pow! Learn AI From First Principles
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold text-stone-900 dark:text-stone-100 mb-6 tracking-wide leading-tight">
              Agentic AI{' '}
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-2xl comic-box-sm rotate-[-1deg]">
                Textbook
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-stone-700 dark:text-stone-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              An interactive, concept-first guide to how AI systems actually work internally.
              Master the &quot;why&quot; before touching a single line of code!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/lessons/${lessons[0].slug}`}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-heading font-bold text-lg comic-box comic-hover transition-all active:translate-x-0 active:translate-y-0"
              >
                Start Chapter 1
                <ArrowRight className="w-5 h-5 stroke-[3]" />
              </Link>

              <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-amber-100 dark:bg-stone-800 text-stone-900 dark:text-amber-300 font-heading font-bold text-sm border-2 border-stone-900 dark:border-stone-700">
                <BookOpen className="w-5 h-5 text-orange-600" />
                <span>{totalLessons} Interactive Lessons</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Cards */}
      <section className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 comic-box-sm comic-hover">
            <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center mb-4 comic-badge">
              <Target className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-stone-900 dark:text-stone-100 mb-2">
              First Principles
            </h3>
            <p className="text-sm font-medium text-stone-600 dark:text-stone-400">
              Unpack intuition behind every AI concept. Understand why solutions exist before how to implement them.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 comic-box-sm comic-hover">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-4 comic-badge">
              <Sparkles className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-stone-900 dark:text-stone-100 mb-2">
              Interactive Quizzes
            </h3>
            <p className="text-sm font-medium text-stone-600 dark:text-stone-400">
              Test your intuition with conceptual quizzes, Mermaid diagrams, and expandable deep dives.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 comic-box-sm comic-hover">
            <div className="w-12 h-12 rounded-xl bg-red-500 text-white flex items-center justify-center mb-4 comic-badge">
              <Flame className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h3 className="font-heading font-bold text-lg text-stone-900 dark:text-stone-100 mb-2">
              Production Mindset
            </h3>
            <p className="text-sm font-medium text-stone-600 dark:text-stone-400">
              Learn trade-offs, architecture patterns, guardrails, and real-world system limitations.
            </p>
          </div>
        </div>
      </section>

      {/* Learning Path Categories */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-stone-950 font-heading font-bold text-xs uppercase tracking-wider comic-badge mb-3">
            Curriculum Map
          </span>
          <h2 className="text-3xl font-heading font-extrabold text-stone-900 dark:text-stone-100">
            Your Agentic AI Quest
          </h2>
        </div>

        <div className="space-y-6">
          {categories.map((category, categoryIndex) => (
            <div
              key={category.id}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 comic-box animate-fade-in"
              style={{ animationDelay: `${categoryIndex * 80}ms` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 pb-4 border-b-2 border-stone-200 dark:border-stone-800">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 text-white flex items-center justify-center text-3xl comic-box-sm flex-shrink-0">
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-xl text-stone-900 dark:text-stone-100">
                    {category.name}
                  </h3>
                  <p className="text-sm font-medium text-stone-600 dark:text-stone-400 mt-1">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {category.lessons.map((lessonSlug) => {
                  const lesson = lessons.find(l => l.slug === lessonSlug);
                  if (!lesson) return null;
                  return (
                    <Link
                      key={lessonSlug}
                      href={`/lessons/${lessonSlug}`}
                      className="group flex items-center gap-3 p-3.5 rounded-xl bg-amber-50/50 dark:bg-stone-800/60 border border-stone-300 dark:border-stone-700 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-stone-800 transition-all hover:translate-x-1"
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-orange-500 group-hover:scale-125 transition-transform" />
                      <span className="font-heading font-bold text-sm text-stone-800 dark:text-stone-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                        {lesson.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t-4 border-orange-500/20 pt-8">
        <div className="max-w-5xl mx-auto px-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white comic-box-sm">
                <Rocket className="w-5 h-5" />
              </div>
              <span className="font-heading font-extrabold text-stone-900 dark:text-stone-100">
                Agentic AI Interactive Textbook
              </span>
            </div>
            <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
              Built with first-principles learning in mind
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}