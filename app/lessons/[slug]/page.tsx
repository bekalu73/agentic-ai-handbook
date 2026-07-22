import { notFound } from 'next/navigation';
import { lessons, categories } from '@/data/lessons';
import { LessonContent } from '@/components/LessonContent';
import { Quiz } from '@/components/Quiz';
import { Glossary } from '@/components/Glossary';
import { LessonNavigation } from '@/components/LessonNavigation';
import { TableOfContents } from '@/components/TableOfContents';
import { ReadingProgress } from '@/components/ReadingProgress';
import { Clock, BookOpen, ChevronRight, Zap } from 'lucide-react';
import Link from 'next/link';

interface LessonPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return lessons.map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = lessons.find(l => l.slug === slug);
  
  if (!lesson) {
    return {
      title: 'Lesson Not Found',
    };
  }

  return {
    title: `${lesson.title} | Agentic AI Textbook`,
    description: lesson.description,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = lessons.find(l => l.slug === slug);

  if (!lesson) {
    notFound();
  }

  const category = categories.find(c => c.id === lesson.category);
  const contentSections = lesson.sections.filter(s => s.id !== 'quiz' && s.id !== 'faq');
  const quizSection = lesson.sections.find(s => s.id === 'quiz');
  const faqSection = lesson.sections.find(s => s.id === 'faq');

  return (
    <>
      <ReadingProgress />
      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12">
        {/* Comic Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm font-heading font-bold text-stone-600 dark:text-stone-400 mb-6">
          <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-orange-500 stroke-[3]" />
          {category && (
            <>
              <span>{category.name}</span>
              <ChevronRight className="w-4 h-4 text-orange-500 stroke-[3]" />
            </>
          )}
          <span className="text-orange-600 dark:text-amber-400 font-extrabold">{lesson.title}</span>
        </nav>

        <div className="flex gap-12">
          {/* Main Article Content */}
          <article className="flex-1 min-w-0 max-w-3xl">
            {/* Comic Header Box */}
            <header className="p-8 mb-10 rounded-3xl bg-white dark:bg-stone-900 comic-box comic-halftone">
              <div className="flex items-center gap-3 mb-4">
                {category && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-500 text-white text-xs font-bold uppercase tracking-wider comic-badge">
                    <span>{category.icon}</span>
                    {category.name}
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-stone-900 dark:text-stone-100 mb-4 leading-tight">
                {lesson.title}
              </h1>
              <p className="text-lg font-medium text-stone-700 dark:text-stone-300 leading-relaxed">
                {lesson.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-6 pt-4 border-t-2 border-stone-200 dark:border-stone-800 text-sm font-heading font-bold text-stone-600 dark:text-stone-400">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-100 dark:bg-stone-800 text-stone-900 dark:text-amber-300 border border-stone-900 dark:border-stone-700">
                  <Clock className="w-4 h-4 text-orange-600" />
                  <span>{lesson.sections.length * 3} min read</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-100 dark:bg-stone-800 text-stone-900 dark:text-orange-300 border border-stone-900 dark:border-stone-700">
                  <BookOpen className="w-4 h-4 text-orange-600" />
                  <span>{lesson.sections.length} sections</span>
                </div>
              </div>
            </header>

            {/* Content Sections */}
            <div className="space-y-12">
              {contentSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 comic-box"
                >
                  <LessonContent content={section.content} />
                </section>
              ))}

              {/* Quiz Section */}
              {quizSection && lesson.quiz.length > 0 && (
                <section id="quiz" className="scroll-mt-24">
                  <div className="flex items-center gap-2 mb-6">
                    <Zap className="w-6 h-6 text-orange-500 stroke-[3]" />
                    <h2 className="text-2xl font-heading font-extrabold text-stone-900 dark:text-stone-100">
                      Test Your Knowledge
                    </h2>
                  </div>
                  <Quiz questions={lesson.quiz} />
                </section>
              )}

              {/* FAQ Section */}
              {faqSection && (
                <section id="faq" className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 comic-box">
                  <h2 className="text-2xl font-heading font-extrabold text-stone-900 dark:text-stone-100 mb-6">
                    Frequently Asked Questions
                  </h2>
                  <LessonContent content={faqSection.content} />
                </section>
              )}

              {/* Glossary */}
              {lesson.glossary.length > 0 && (
                <section className="mt-12">
                  <Glossary terms={lesson.glossary} />
                </section>
              )}
            </div>

            {/* Navigation */}
            <div className="mt-12">
              <LessonNavigation currentSlug={lesson.slug} />
            </div>
          </article>

          {/* Table of Contents Sidebar */}
          <aside className="hidden xl:block w-64 flex-shrink-0">
            <div className="sticky top-24 p-5 rounded-2xl bg-white dark:bg-stone-900 comic-box-sm">
              <TableOfContents sections={contentSections} />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}