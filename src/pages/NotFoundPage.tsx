import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="Page Not Found | Ultimate Autos NG"
        description="The page you requested could not be found on Ultimate Autos NG."
      />
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-28 text-center">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C8A45D] mb-3">404</p>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#101114]">Page Not Found</h1>
        <p className="mt-4 text-base text-[#555860] max-w-md mx-auto">
          The page or vehicle listing you are looking for may have moved or been removed.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/vehicles"
            className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 text-sm font-semibold text-[#101114] hover:border-[#101114] transition-colors"
          >
            <span>Browse All Vehicles</span>
          </Link>
        </div>
      </section>
    </>
  );
}
