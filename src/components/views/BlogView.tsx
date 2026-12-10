import React, { useState } from 'react';
import { blogData } from '../../data/blogData';
import { BlogPost } from '../../types';
import { Calendar, Clock, User, ArrowRight, Search } from 'lucide-react';
import { AccentDash, btnOutline, btnPrimary, card, DisplayTitle, DotGrid, Eyebrow, hoverLift, ink, Reveal, Skyline, tintPanel } from '../common/ui';
import { inputClass } from '../common/Form';

interface BlogViewProps {
  onSelectArticle: (post: BlogPost) => void;
  onStartProject: () => void;
}

export const BlogView: React.FC<BlogViewProps> = ({
  onSelectArticle,
  onStartProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Articles' },
    { id: 'Software Engineering', label: 'Software Engineering' },
    { id: 'AI & Automation', label: 'AI & Automation' },
    { id: 'Web Development', label: 'Web Development' },
    { id: 'Technology', label: 'Databases & Cloud' },
  ];

  const filteredPosts = blogData.filter((post) => {
    const matchesCat =
      selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-white text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 lg:pt-36 pb-12 lg:pb-14">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 88% 18%, rgba(5,150,217,0.12), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(14,165,233,0.08), transparent 70%)' }}
        />
        <DotGrid />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow words={['Insights', 'Blueprints', 'Notes']} />
            </Reveal>
            <Reveal delay={0.05}>
              <DisplayTitle as="h1" accent="product strategy." className="mt-6 text-[2.6rem] sm:text-[3.6rem] lg:text-[4.2rem]">
                Technical thinking &amp;
              </DisplayTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                In-depth architectural analysis, practical AI implementation advice, and software engineering philosophy from the AB TechSol engineering group.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles by category">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(c.id)}
                  aria-pressed={selectedCategory === c.id}
                  className={`h-10 px-4 rounded-full text-[13px] font-semibold whitespace-nowrap border active:scale-[0.97] transition cursor-pointer ${
                    selectedCategory === c.id
                      ? 'bg-[#027DBC] border-[#027DBC] text-white shadow-[0_10px_22px_-12px_rgba(2,125,188,0.8)]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-[#BAE6FD] hover:text-[#0B1A33]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search aria-hidden className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insights..."
                aria-label="Search articles"
                className={inputClass(undefined, true)}
              />
            </div>
          </Reveal>

          {/* Articles Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {filteredPosts.map((post, i) => (
                <Reveal key={post.id} delay={i * 0.06} className="h-full">
                  <article
                    className={`group relative h-full flex flex-col p-6 sm:p-8 ${card} ${hoverLift} has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-[#0596D9] has-[button:focus-visible]:ring-offset-2`}
                  >
                    <span className="self-start rounded-full px-2.5 py-0.5 text-[12px] font-medium border border-[#BAE6FD] bg-[#F0F9FF] text-[#027DBC]">
                      {post.category}
                    </span>

                    <h2 className={`mt-5 font-display font-semibold text-[19px] sm:text-xl leading-snug tracking-[-0.01em] ${ink} group-hover:text-[#027DBC] transition-colors`}>
                      <button
                        type="button"
                        onClick={() => onSelectArticle(post)}
                        className="text-left cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:rounded-[24px] after:content-['']"
                      >
                        {post.title}
                      </button>
                    </h2>
                    <AccentDash />

                    <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">{post.excerpt}</p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span key={tag} className="rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 text-slate-600">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6">
                      <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-slate-500">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar aria-hidden className="w-4 h-4 text-[#0596D9]" />
                            {post.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock aria-hidden className="w-4 h-4 text-[#0596D9]" />
                            {post.readTime}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <User aria-hidden className="w-4 h-4 text-[#0596D9]" />
                            {post.author}
                          </span>
                        </div>
                        <span aria-hidden className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC]">
                          Read article
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className={`${card} px-6 py-14 text-center`}>
              <p className={`font-display font-semibold text-lg ${ink}`}>No articles match your search.</p>
              <p className="mt-2 text-sm text-slate-600">Try another keyword or category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className={`${btnOutline} mt-6`}
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Closing CTA */}
          <Reveal className="mt-20">
            <div className={`relative overflow-hidden ${tintPanel} px-6 pt-12 pb-40 sm:pb-48 text-center`}>
              <h2 className={`font-display font-bold text-[1.9rem] sm:text-[2.6rem] leading-[1.05] tracking-[-0.045em] ${ink}`}>
                Got a build in <span className="text-[#0596D9]">mind?</span>
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-[15px] sm:text-base text-slate-600 leading-relaxed">
                Tell us what you are planning and our engineers will help you scope it, step by step.
              </p>
              <button type="button" onClick={onStartProject} className={`${btnPrimary} mt-7 relative z-10`}>
                Start a project <ArrowRight className="w-4 h-4" />
              </button>
              <Skyline className="absolute inset-x-0 bottom-0 w-full h-32 sm:h-40 text-[#BAE6FD]" fillClassName="fill-[#F5FBFF]" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
