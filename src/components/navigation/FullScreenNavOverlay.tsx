import { useEffect, useRef, useState, type RefObject } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { buildWhatsAppUrl } from '../../utils/inventory';
import {
  PRIMARY_NAV_ITEMS,
  parseSectionTarget,
  smoothScrollToElement,
  type NavSubItem,
} from '../../utils/navigation';
import { AnimatedChevronIcon, MorphingMenuIcon } from './AnimatedNavIcons';
import type { SiteContent } from '../../types/dealership';

interface FullScreenNavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
  siteContent: SiteContent;
  wishlistCount: number;
  compareCount: number;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function FullScreenNavOverlay({
  isOpen,
  onClose,
  currentPath,
  siteContent,
  wishlistCount,
  compareCount,
  triggerRef,
}: FullScreenNavOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>('pre-owned');
  const [expandedNestedKey, setExpandedNestedKey] = useState<string | null>('Buyer Tools');

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  const handleLinkClick = (to: string) => {
    const { path, sectionId } = parseSectionTarget(to);
    onClose();

    if (sectionId) {
      if (currentPath === path) {
        window.setTimeout(() => {
          smoothScrollToElement(sectionId, 76, Boolean(prefersReducedMotion));
        }, 120);
      } else {
        navigate(`${path}#${sectionId}`);
      }
      return;
    }

    navigate(path);
  };

  const renderNestedItem = (sub: NavSubItem) => {
    const hasChildren = Boolean(sub.children && sub.children.length > 0);
    const isNestedExpanded = expandedNestedKey === sub.label;

    if (!hasChildren) {
      const isActive = currentPath === sub.to;
      return (
        <button
          key={`${sub.label}-${sub.to}`}
          type="button"
          onClick={() => handleLinkClick(sub.to)}
          className={`w-full text-left py-2 px-3 flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
            isActive ? 'text-[#C8A45D]' : 'text-white/75 hover:text-white hover:bg-white/5'
          }`}
        >
          <span>{sub.label}</span>
          {sub.description && (
            <span className="hidden sm:inline text-xs text-white/40">{sub.description}</span>
          )}
        </button>
      );
    }

    return (
      <div key={sub.label} className="border-l border-white/10 pl-3 my-1">
        <button
          type="button"
          onClick={() => setExpandedNestedKey((prev) => (prev === sub.label ? null : sub.label))}
          aria-expanded={isNestedExpanded}
          className="w-full text-left py-2 px-2 flex items-center justify-between gap-2 text-sm font-medium text-white/90 hover:text-[#C8A45D] transition-colors cursor-pointer"
        >
          <span>{sub.label}</span>
          <AnimatedChevronIcon isOpen={isNestedExpanded} className="w-4 h-4 text-[#C8A45D]" />
        </button>

        <AnimatePresence initial={false}>
          {isNestedExpanded && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_LUXURY }}
              className="overflow-hidden pl-2 space-y-1"
            >
              {sub.children?.map((child) => (
                <button
                  key={child.to}
                  type="button"
                  onClick={() => handleLinkClick(child.to)}
                  className={`w-full text-left py-1.5 px-2 text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    currentPath === child.to
                      ? 'text-[#C8A45D]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  <span>{child.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen dealership navigation"
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { clipPath: 'circle(0% at calc(100% - 36px) 32px)', opacity: 0.96 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { clipPath: 'circle(155% at calc(100% - 36px) 32px)', opacity: 1 }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { clipPath: 'circle(0% at calc(100% - 36px) 32px)', opacity: 0.95 }
          }
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.52, ease: EASE_LUXURY }}
          className="fixed inset-0 z-50 bg-[#08090B] text-white overflow-y-auto"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 min-h-full flex flex-col justify-between py-5 sm:py-7">
            {/* Top Overlay Header */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div>
                <button
                  type="button"
                  onClick={() => handleLinkClick('/')}
                  className="text-lg font-bold tracking-tight text-white hover:text-[#C8A45D] transition-colors cursor-pointer"
                >
                  Ultimate Autos NG
                </button>
                <p className="text-xs text-[#A5A7AD] mt-0.5">
                  Luxury &amp; Executive Vehicles · Lexus, BMW, Mercedes-Benz, Toyota &amp; Acura
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close full-screen navigation"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/15 text-white hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors cursor-pointer"
              >
                <MorphingMenuIcon isOpen={true} className="w-5 h-5" />
              </button>
            </div>

            {/* Staggered Multi-Column Navigation Body */}
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: prefersReducedMotion ? 0 : 0.045,
                    delayChildren: prefersReducedMotion ? 0 : 0.14,
                  },
                },
              }}
              className="py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Primary Navigation with Responsive Accordion Sub-levels */}
              <div className="lg:col-span-7 space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-4">
                  Navigation Directory
                </p>

                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const hasSub = Boolean(item.subItems && item.subItems.length > 0);
                  const isExpanded = expandedGroupId === item.id;
                  const isActive =
                    item.to === '/'
                      ? currentPath === '/'
                      : item.matchPaths.some((p) => currentPath.startsWith(p));

                  return (
                    <motion.div
                      key={item.id}
                      variants={{
                        hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.36, ease: EASE_LUXURY },
                        },
                      }}
                      className="border-b border-white/10 pb-2"
                    >
                      <div className="flex items-center justify-between gap-4 py-2">
                        <button
                          type="button"
                          onClick={() => handleLinkClick(item.to)}
                          className={`group flex items-baseline gap-4 text-left cursor-pointer ${
                            isActive ? 'text-[#C8A45D]' : 'text-white hover:text-[#C8A45D]'
                          } transition-colors`}
                        >
                          <span className="text-xs font-mono text-white/40 group-hover:text-[#C8A45D]">
                            0{idx + 1}
                          </span>
                          <span className="text-2xl sm:text-3xl font-bold tracking-tight">
                            {item.label}
                          </span>
                        </button>

                        {hasSub && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedGroupId((prev) => (prev === item.id ? null : item.id))
                            }
                            aria-expanded={isExpanded}
                            aria-label={`Toggle ${item.label} submenu`}
                            className="w-10 h-10 inline-flex items-center justify-center border border-white/10 text-white/80 hover:border-[#C8A45D] hover:text-[#C8A45D] transition-colors cursor-pointer"
                          >
                            <AnimatedChevronIcon isOpen={isExpanded} className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {hasSub && (
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={
                                prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }
                              }
                              animate={
                                prefersReducedMotion
                                  ? { opacity: 1 }
                                  : { height: 'auto', opacity: 1 }
                              }
                              exit={
                                prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                              }
                              transition={{ duration: 0.25, ease: EASE_LUXURY }}
                              className="overflow-hidden pl-8 pb-3 space-y-1"
                            >
                              {item.subItems?.map((sub) => renderNestedItem(sub))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Column: Quick Marketplace Actions & Lagos Contact Info */}
              <motion.div
                variants={{
                  hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4, ease: EASE_LUXURY },
                  },
                }}
                className="lg:col-span-5 space-y-8 bg-[#101114] border border-white/10 p-6 sm:p-8"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-4">
                    Quick Access
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/request-vehicle')}
                      className="px-4 py-3 bg-[#C8A45D] text-[#08090B] text-xs font-semibold hover:bg-[#b5914a] transition-colors text-center cursor-pointer"
                    >
                      Request a Vehicle
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/wishlist')}
                      className="px-4 py-3 border border-white/15 text-white text-xs font-semibold hover:border-[#C8A45D] transition-colors text-center cursor-pointer"
                    >
                      Saved Wishlist ({wishlistCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/compare')}
                      className="px-4 py-3 border border-white/15 text-white text-xs font-semibold hover:border-[#C8A45D] transition-colors text-center cursor-pointer"
                    >
                      Compare ({compareCount}/3)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/admin')}
                      className="px-4 py-3 border border-white/15 text-white/80 text-xs font-medium hover:border-[#C8A45D] hover:text-white transition-colors text-center cursor-pointer"
                    >
                      Dealership Admin
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 space-y-3 text-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#A5A7AD] font-semibold">
                    Lagos Showroom
                  </p>
                  <p className="flex items-start gap-2.5 text-white/85">
                    <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{siteContent.location}</span>
                  </p>
                  <a
                    href={`tel:${siteContent.whatsapp}`}
                    className="flex items-center gap-2.5 text-white hover:text-[#C8A45D] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
                    <span>{siteContent.phone}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Ultimate Autos NG, I would like to enquire about a vehicle.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-white hover:text-[#C8A45D] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C8A45D] shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {siteContent.whatsapp}</span>
                  </a>
                  <p className="text-xs text-[#A5A7AD] pt-1">{siteContent.sundayHours}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Bottom Legal Links */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A5A7AD]">
              <span>Ultimate Autos NG · Lagos Showroom</span>
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/privacy-policy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick('/terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
