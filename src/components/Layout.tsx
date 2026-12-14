import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUp,
  Facebook,
  GitCompareArrows,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { buildWhatsAppUrl } from '../utils/inventory';
import { SHOWROOM_LOCATIONS } from '../utils/showcaseCatalog';
import { FloatingWhatsAppButton } from './WhatsAppButton';
import { SiteNavbar } from './navigation/SiteNavbar';

export function Layout({ children }: { children: React.ReactNode }) {
  const { siteContent, compareIds, vehicles, clearCompare } = useDealership();
  const { pathname } = useLocation();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const currentYear = new Date().getFullYear();

  const comparedVehicles = vehicles.filter((v) => compareIds.includes(v.id));
  const isAdminRoute = pathname.startsWith('/admin');
  const isHomeRoute = pathname === '/';
  const showCompareBar = comparedVehicles.length > 0 && !isAdminRoute;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#101114]">
      <SiteNavbar />

      {/* Main Page Content */}
      <main className={`flex-1 ${isHomeRoute ? 'pt-0' : 'pt-16'}`}>{children}</main>

      {/* Active Compare Drawer Bar (hidden on /admin) */}
      {showCompareBar && (
        <div className="sticky bottom-0 z-30 bg-[#101114] text-white border-t border-[#E85A1B]/50">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <GitCompareArrows className="w-4 h-4 text-[#E85A1B] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium truncate">
                Compare ({comparedVehicles.length}/3):{' '}
                <span className="text-[#A5A7AD]">
                  {comparedVehicles.map((v) => `${v.year} ${v.make} ${v.model}`).join(' · ')}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs text-[#A5A7AD] hover:text-white transition-colors cursor-pointer"
              >
                Clear
              </button>
              <Link
                to="/compare"
                className="px-3.5 py-1.5 bg-[#E85A1B] text-white text-xs font-semibold hover:bg-[#cf4d14] transition-colors whitespace-nowrap"
              >
                Compare
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Floating Back to Top Button */}
      {showBackToTop && !isAdminRoute && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`fixed left-5 z-30 w-11 h-11 rounded-full bg-[#101114] text-white border border-white/20 shadow-lg hover:bg-[#E85A1B] hover:border-[#E85A1B] inline-flex items-center justify-center transition-all cursor-pointer ${
            showCompareBar ? 'bottom-16' : 'bottom-5'
          }`}
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {!isAdminRoute && <FloatingWhatsAppButton offsetUp={showCompareBar} />}

      {/* Clean Independent Multi-Brand Dealership Footer */}
      <footer className="bg-[#08090B] text-white border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 space-y-10">
          {/* Row 1: Standalone Brand Lockup & Quick Inventory Links by Brand */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white">Ultimate Autos NG</h2>
              <p className="mt-1 text-xs text-[#A5A7AD]">
                Independent Luxury &amp; Executive Vehicle Dealership · Lagos, Nigeria
              </p>
            </div>

            <nav aria-label="Footer inventory by brand" className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm">
              <Link to="/vehicles?make=Lexus" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Lexus
              </Link>
              <Link to="/vehicles?make=BMW" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                BMW
              </Link>
              <Link to="/vehicles?make=Mercedes-Benz" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Mercedes-Benz
              </Link>
              <Link to="/vehicles?make=Toyota" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Toyota
              </Link>
              <Link to="/vehicles?make=Acura" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Acura
              </Link>
              <Link to="/vehicles?condition=Brand%20New" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Brand New
              </Link>
              <Link to="/foreign-used" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Pre-Owned
              </Link>
              <Link to="/financing" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Financing
              </Link>
              <Link to="/about" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                About Us
              </Link>
              <Link to="/contact?subject=test-drive" className="text-white/80 hover:text-[#E85A1B] transition-colors">
                Book Test Drive
              </Link>
            </nav>
          </div>

          {/* Row 2: Sales / Service Contact Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#A5A7AD] font-semibold">
                Luxury Sales Desk
              </p>
              <a
                href={`tel:${siteContent.whatsapp}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E85A1B] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E85A1B]" aria-hidden="true" />
                <span>{siteContent.phone}</span>
              </a>
              <p className="mt-1 text-xs text-[#A5A7AD]">Direct advisor enquiries</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#A5A7AD] font-semibold">
                WhatsApp Concierge
              </p>
              <a
                href={buildWhatsAppUrl('Hello Ultimate Autos NG, I would like to enquire about a vehicle.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E85A1B] transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#E85A1B]" aria-hidden="true" />
                <span>{siteContent.whatsapp}</span>
              </a>
              <p className="mt-1 text-xs text-[#A5A7AD]">Video walkarounds &amp; availability</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#A5A7AD] font-semibold">
                Test Drives &amp; Maintenance
              </p>
              <Link
                to="/contact?subject=test-drive"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E85A1B] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E85A1B]" aria-hidden="true" />
                <span>Book Inspection or Drive</span>
              </Link>
              <p className="mt-1 text-xs text-[#A5A7AD]">150-point pre-delivery diagnostics</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#A5A7AD] font-semibold">
                Pre-Order &amp; Sourcing
              </p>
              <Link
                to="/request-vehicle"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E85A1B] transition-colors"
              >
                <Share2 className="w-4 h-4 text-[#E85A1B]" aria-hidden="true" />
                <span>Request Custom Trim</span>
              </Link>
              <p className="mt-1 text-xs text-[#A5A7AD]">Direct bespoke orders across 5 marques</p>
            </div>
          </div>

          {/* Row 3: 4-Column Showroom Locations & Operating Notice */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-white/10">
            {SHOWROOM_LOCATIONS.map((branch) => (
              <div key={branch.id} className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E85A1B]">
                  {branch.badgeLabel}
                </p>
                <h3 className="text-sm font-bold text-white">{branch.name}</h3>
                <p className="text-xs text-[#A5A7AD] leading-relaxed">{branch.address}</p>
                <p className="text-xs text-white/80 tabular-nums">{branch.phone}</p>
              </div>
            ))}

            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E85A1B]">
                Showroom Schedule
              </p>
              <h3 className="text-sm font-bold text-white">Operating Hours Notice</h3>
              <p className="text-xs text-[#A5A7AD] leading-relaxed">{siteContent.sundayHours}</p>
              <p className="text-xs text-[#A5A7AD]">
                Call <span className="text-white/85 tabular-nums">{siteContent.phone}</span> ahead of your visit to confirm viewing appointments.
              </p>
            </div>
          </div>

          {/* Row 4: Copyright, Legal Links & Circular Social Icons */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#A5A7AD]">
            <div className="space-y-2">
              <p>© {currentYear} Ultimate Autos NG. Independent Automotive Dealership. All rights reserved.</p>
              <div className="flex flex-wrap items-center gap-6">
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms and Conditions
                </Link>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Buyer FAQ
                </Link>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Dealership Admin
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-3" aria-label="Social media and messaging links">
              <a
                href={buildWhatsAppUrl('Hello Ultimate Autos NG, I have an enquiry from your website.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Ultimate Autos NG on WhatsApp"
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-[#E85A1B] hover:border-[#E85A1B] inline-flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Ultimate Autos NG on Instagram"
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-[#E85A1B] hover:border-[#E85A1B] inline-flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Ultimate Autos NG on Facebook"
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-[#E85A1B] hover:border-[#E85A1B] inline-flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${siteContent.whatsapp}`}
                aria-label="Call Ultimate Autos NG"
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-[#E85A1B] hover:border-[#E85A1B] inline-flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
