import { Star } from 'lucide-react';
import type { GoogleReview, ReviewSortOption } from '../data/reviewsData';

export const REVIEW_SORT_OPTIONS: { value: ReviewSortOption; label: string }[] = [
  { value: 'relevant', label: 'Most relevant' },
  { value: 'newest', label: 'Newest' },
  { value: 'highest', label: 'Highest' },
  { value: 'lowest', label: 'Lowest' },
];

export function GoogleReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="bg-white border border-black/10 p-6 flex flex-col justify-between gap-5">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#101114]">{review.author}</h3>
            {review.reviewerMeta && (
              <p className="text-xs text-[#6B6E75] mt-0.5">{review.reviewerMeta}</p>
            )}
          </div>
          {review.isNew && (
            <span className="px-2 py-0.5 bg-[#C8A45D]/15 text-[#8A6B2F] text-[11px] font-semibold uppercase tracking-wider shrink-0">
              New
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <div
            className="flex items-center gap-0.5 text-[#C8A45D]"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {[0, 1, 2, 3, 4].map((idx) => (
              <Star
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx < review.rating
                    ? 'fill-[#C8A45D] text-[#C8A45D]'
                    : 'text-black/20'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-xs text-[#6B6E75]">{review.dateLabel}</span>
        </div>

        {review.quote ? (
          <p className="text-sm text-[#101114] leading-relaxed">“{review.quote}”</p>
        ) : (
          <p className="text-xs italic text-[#6B6E75]">Rated {review.rating} stars on Google</p>
        )}

        {review.reaction && (
          <div className="mt-3 inline-flex items-center gap-1 px-2 py-0.5 bg-[#F5F5F3] border border-black/10 text-xs text-[#555860]">
            <span>{review.reaction}</span>
          </div>
        )}
      </div>

      {review.ownerReply && (
        <div className="pt-3 border-t border-black/10 pl-3 border-l-2 border-l-[#C8A45D]">
          <p className="text-xs font-semibold text-[#101114]">
            Response from the owner
            <span className="font-normal text-[#6B6E75] ml-1.5">
              · {review.ownerReply.dateLabel}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#555860] leading-relaxed">
            {review.ownerReply.text}
          </p>
        </div>
      )}
    </article>
  );
}
