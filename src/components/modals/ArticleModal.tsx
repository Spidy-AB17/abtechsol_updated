import React, { useState } from 'react';
import { BlogPost } from '../../types';
import { Calendar, Clock, User, Share2, Check, ArrowRight } from 'lucide-react';
import { AccentDash, btnPrimary, ink } from '../common/ui';
import { ModalSheet, sheetLabel } from './ModalSheet';

interface ArticleModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onStartProject: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ post, onClose, onStartProject }) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ModalSheet
      open={!!post}
      onClose={onClose}
      labelledBy="article-modal-title"
      closeLabel="Close article"
      header={
        post && (
          <div className="flex items-center justify-between gap-3">
            <p className={`min-w-0 truncate ${sheetLabel}`}>Insights · {post.category}</p>
            <button
              type="button"
              onClick={handleShare}
              title="Share article link"
              className="shrink-0 inline-flex items-center gap-1.5 h-11 px-4 rounded-full border border-slate-200 text-[13px] font-semibold text-slate-700 hover:border-[#BAE6FD] hover:bg-[#F0F9FF] active:scale-[0.97] transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#0596D9]" /> : <Share2 className="w-4 h-4 text-[#0596D9]" />}
              <span className="sr-only sm:not-sr-only" aria-live="polite">
                {copied ? 'Link copied' : 'Share'}
              </span>
            </button>
          </div>
        )
      }
      footer={
        post && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-[13px] text-slate-600">
              Written by <span className={`font-semibold ${ink}`}>{post.author}</span> ({post.authorRole})
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject();
              }}
              className={`${btnPrimary} w-full sm:w-auto`}
            >
              Discuss this topic <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )
      }
    >
      {post && (
        <article className="max-w-2xl mx-auto">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#0596D9]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#0596D9]" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#0596D9]" />
              {post.author}
            </span>
          </div>

          <h1 id="article-modal-title" className={`mt-4 font-display font-semibold text-[1.75rem] sm:text-[2.2rem] leading-[1.12] tracking-[-0.035em] ${ink}`}>
            {post.title}
          </h1>
          <AccentDash />

          <p className="mt-6 pl-4 border-l-2 border-[#0EA5E9] text-base sm:text-[17px] text-slate-600 leading-relaxed">{post.excerpt}</p>

          <div className="mt-7 space-y-5 text-[15px] sm:text-base text-slate-700 leading-[1.75]">
            {post.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-9 pt-6 border-t border-slate-100">
            <h2 className={`${sheetLabel} mb-3`}>Topics</h2>
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 text-slate-600">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      )}
    </ModalSheet>
  );
};
