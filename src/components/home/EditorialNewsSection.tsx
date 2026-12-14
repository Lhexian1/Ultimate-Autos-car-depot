import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import {
  EDITORIAL_NEWS_ARTICLES,
  type NewsArticleItem,
} from '../../utils/showcaseCatalog';
import { resolveShowcaseImage } from '../../data/showcaseMedia';
import { VehicleImage } from '../VehicleImage';

export function EditorialNewsSection() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticleItem | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  const featuredStory =
    EDITORIAL_NEWS_ARTICLES.find((a) => a.featured) ?? EDITORIAL_NEWS_ARTICLES[0];
  const secondaryStories = EDITORIAL_NEWS_ARTICLES.filter((a) => a.id !== featuredStory.id);

  return (
    <section
      id="editorial-news"
      aria-label="Latest news and buyer guides"
      className="scroll-mt-20 max-w-[1280px] mx-auto px-4 sm:px-6 py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#E85A1B] font-semibold mb-2">
            Dealership Journal
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101114]">
            Automotive News &amp; Buying Guides
          </h2>
        </div>

        <Link
          to="/faq"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#101114] hover:text-[#E85A1B] transition-colors whitespace-nowrap"
        >
          <span>View Buyer FAQs</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Asymmetric Editorial Bento Layout: 1 Large Left + 2 Stacked Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Featured Large Left Card */}
        <article className="lg:col-span-7">
          <button
            type="button"
            onClick={() => setSelectedArticle(featuredStory)}
            className="group relative w-full h-full min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden bg-[#08090B] text-white text-left flex flex-col justify-end p-7 sm:p-9 cursor-pointer"
          >
            <VehicleImage
              src={resolveShowcaseImage(featuredStory.imageKey)}
              alt={featuredStory.title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/45 to-transparent" />

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-xs text-white/80 font-medium">
                  {featuredStory.category} · {featuredStory.date} · {featuredStory.readTime}
                </p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {featuredStory.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/80 leading-relaxed line-clamp-2">
                  {featuredStory.excerpt}
                </p>
              </div>

              <span className="w-11 h-11 rounded-full bg-white text-[#08090B] group-hover:bg-[#E85A1B] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        </article>

        {/* Two Stacked Right Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {secondaryStories.map((story) => (
            <article key={story.id} className="flex-1">
              <button
                type="button"
                onClick={() => setSelectedArticle(story)}
                className="group relative w-full h-full min-h-[218px] rounded-2xl overflow-hidden bg-[#08090B] text-white text-left flex flex-col justify-end p-6 cursor-pointer"
              >
                <VehicleImage
                  src={resolveShowcaseImage(story.imageKey)}
                  alt={story.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/45 to-transparent" />

                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/80 font-medium">
                      {story.category} · {story.date}
                    </p>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-white">
                      {story.title}
                    </h3>
                  </div>

                  <span className="w-10 h-10 rounded-full bg-white text-[#08090B] group-hover:bg-[#E85A1B] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-dialog-title"
          className="fixed inset-0 z-50 bg-[#08090B]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white text-[#101114] rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-black/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/8] w-full overflow-hidden bg-[#101114]">
              <VehicleImage
                src={resolveShowcaseImage(selectedArticle.imageKey)}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#6B6E75]">
                    {selectedArticle.category} · {selectedArticle.date} · {selectedArticle.readTime}
                  </p>
                  <h3 id="article-dialog-title" className="mt-2 text-2xl font-bold text-[#101114]">
                    {selectedArticle.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="w-10 h-10 rounded-full border border-black/15 inline-flex items-center justify-center text-[#101114] hover:bg-[#F5F5F3] shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm sm:text-base text-[#555860] leading-relaxed">
                {selectedArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/contact?subject=test-drive"
                  onClick={() => setSelectedArticle(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E85A1B] text-white text-xs font-semibold hover:bg-[#cf4d14] transition-colors"
                >
                  <span>Book An Inspection or Test Drive</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="text-xs font-semibold text-[#555860] hover:text-[#101114] cursor-pointer"
                >
                  Close Story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
