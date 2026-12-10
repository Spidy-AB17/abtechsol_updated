import React from 'react';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';
import { blogData } from '../../data/blogData';
import { BlogPost } from '../../types';
import { AccentDash, BraceTitle, Hi, Reveal, Sep, card, hoverLift, ink } from '../common/ui';

interface NewsSectionProps {
  onSelectArticle: (post: BlogPost) => void;
  onViewAll: () => void;
}

const byDate = [...blogData].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
const latest = byDate.slice(0, 3);
const topicCount = new Set(blogData.map((p) => p.category)).size;
const newest = byDate.length ? new Date(Date.parse(byDate[0].date)).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : '';

/** Home-page "News & articles": the three most recent blog posts. */
export const NewsSection: React.FC<NewsSectionProps> = ({ onSelectArticle, onViewAll }) => (
  <section className="py-24 lg:py-28 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BraceTitle
        lead="News &"
        accent="Articles"
        className="mb-8 lg:mb-10"
        sub={
          <>
            {blogData.length} articles
            <Sep />
            {topicCount} topics — <Hi>written by our team</Hi>
            {newest && (
              <>
                <Sep />
                Latest {newest}
              </>
            )}
          </>
        }
      />

      <div className="flex justify-end mb-3">
        <button
          type="button"
          onClick={onViewAll}
          aria-label="View all news and articles"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC] hover:text-[#0369A1] hover:underline underline-offset-4 active:scale-[0.97] transition cursor-pointer"
        >
          View all <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-2xl mx-auto lg:max-w-none">
        {latest.map((post, i) => (
          <Reveal key={post.id} delay={i * 0.06} className="h-full">
            <article className={`group h-full flex flex-col p-6 sm:p-7 ${card} ${hoverLift}`}>
              <span className="self-start inline-flex items-center rounded-full bg-white border border-[#BAE6FD] px-2.5 py-0.5 text-[12px] font-semibold text-[#027DBC]">
                {post.category}
              </span>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4 text-[#0596D9] shrink-0" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#0596D9] shrink-0" />
                  {post.readTime}
                </span>
              </p>
              <h3 className={`mt-4 font-display font-semibold text-[19px] leading-snug tracking-[-0.01em] ${ink}`}>{post.title}</h3>
              <AccentDash />
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 line-clamp-2">{post.excerpt}</p>
              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => onSelectArticle(post)}
                  aria-label={`Read article: ${post.title}`}
                  className="w-full h-12 rounded-xl border border-[#0596D9] text-[#027DBC] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#F0F9FF] active:scale-[0.97] transition cursor-pointer"
                >
                  Read article <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
