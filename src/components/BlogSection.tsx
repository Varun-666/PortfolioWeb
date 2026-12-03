import { ArrowUpRight, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { BlogPost } from '../types/portfolio';

export function BlogSection() {
  const { data } = usePortfolio();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories = ['All', ...Array.from(new Set(data.blogPosts.map((p) => p.category)))];

  const filteredPosts = data.blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.tags.some((t) => t.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    if (activePost) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  return (
    <section id="blog" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-cyan-400">03. Technical Writing</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Engineering Notes & Field Logs
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles or tags..."
                aria-label="Search blog articles"
                className="h-10 w-full rounded-lg border border-slate-800 bg-[#0B0F17] pl-9 pr-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none sm:w-64"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-800 bg-[#0D121D] p-10 text-center">
            <p className="text-sm text-slate-400">No technical notes match "{searchQuery}".</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0D121D] p-6 transition-colors duration-150 hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                    <span className="text-cyan-400">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-50">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <p className="font-mono text-xs text-slate-500 truncate">
                    {post.tags.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <article
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0D121D] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute right-5 top-5 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-700 bg-[#121928] text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span className="text-cyan-400">{activePost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.readTime}</span>
            </div>

            <h3
              id="blog-modal-title"
              className="mt-3 pr-10 font-display text-2xl font-bold text-slate-50 sm:text-3xl"
            >
              {activePost.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {activePost.excerpt}
            </p>

            <div className="mt-8 space-y-6 border-t border-slate-800 pt-6">
              {activePost.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="font-display text-lg font-semibold text-slate-100">
                    {sec.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{sec.body}</p>
                  {sec.codeSnippet && (
                    <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#07090E] p-4 font-mono text-xs leading-relaxed text-cyan-200">
                      <code>{sec.codeSnippet}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-800 pt-4 font-mono text-xs text-slate-400">
              {activePost.tags.join(' · ')}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
