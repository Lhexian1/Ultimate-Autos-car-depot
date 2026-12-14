import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { useDealership } from '../../context/DealershipContext';
import {
  computeNavScrollState,
  isNavGroupActive,
  parseSectionTarget,
  PRIMARY_NAV_ITEMS,
  smoothScrollToElement,
  type NavGroupItem,
  type NavScrollState,
  type NavSubItem,
} from '../../utils/navigation';
import { MagneticWrapper } from './MagneticWrapper';
import {
  AnimatedChevronIcon,
  AnimatedSearchIcon,
  AnimatedWishlistIcon,
  MorphingMenuIcon,
} from './AnimatedNavIcons';
import { FullScreenNavOverlay } from './FullScreenNavOverlay';
import { NewCarMegaMenu } from './NewCarMegaMenu';

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function SiteNavbar() {
  const { siteContent, wishlistIds, compareIds } = useDealership();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [overlayOpen, setOverlayOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [activeSubFlyoutLabel, setActiveSubFlyoutLabel] = useState<string | null>(null);
  const [headerFocusWithin, setHeaderFocusWithin] = useState(false);

  const [scrollState, setScrollState] = useState<NavScrollState>({
    scrollY: 0,
    isScrolled: false,
    isHidden: false,
    scrollDirection: 'idle',
    scrollProgress: 0,
  });

  const prevScrollYRef = useRef(0);
  const prevHiddenRef = useRef(false);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const hoverOpenTimeRef = useRef<number>(0);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const forceVisible = Boolean(openDropdownId || searchOpen || overlayOpen || headerFocusWithin);

  const updateScroll = useCallback(() => {
    const doc = document.documentElement;
    const next = computeNavScrollState({
      scrollY: window.scrollY,
      prevScrollY: prevScrollYRef.current,
      docHeight: doc.scrollHeight,
      viewportHeight: window.innerHeight,
      prevHidden: prevHiddenRef.current,
      forceVisible,
    });
    prevScrollYRef.current = next.scrollY;
    prevHiddenRef.current = next.isHidden;
    setScrollState(next);
  }, [forceVisible]);

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateScroll();
      });
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [updateScroll]);

  useEffect(() => {
    setOpenDropdownId(null);
    setActiveSubFlyoutLabel(null);
    setSearchOpen(false);
    setOverlayOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openDropdownId && !searchOpen) return;

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdownId(null);
        setActiveSubFlyoutLabel(null);
        setSearchOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null);
        setActiveSubFlyoutLabel(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [openDropdownId, searchOpen]);

  const cancelHoverClose = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const scheduleHoverClose = () => {
    cancelHoverClose();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
      setActiveSubFlyoutLabel(null);
    }, 170);
  };

  const handleOpenDropdown = (item: NavGroupItem, viaHover = false) => {
    if (!item.hasMegaMenu && (!item.subItems || item.subItems.length === 0)) {
      setOpenDropdownId(null);
      return;
    }
    cancelHoverClose();
    if (viaHover) {
      hoverOpenTimeRef.current = Date.now();
    }
    setOpenDropdownId(item.id);
    const firstNested = item.subItems?.find((s) => s.children && s.children.length > 0);
    setActiveSubFlyoutLabel(firstNested ? firstNested.label : null);
  };

  const handleDestination = (to: string) => {
    const { path, sectionId } = parseSectionTarget(to);
    setOpenDropdownId(null);
    setActiveSubFlyoutLabel(null);
    setSearchOpen(false);

    if (sectionId) {
      if (pathname === path) {
        smoothScrollToElement(sectionId, 76, Boolean(prefersReducedMotion));
      } else {
        navigate(`${path}#${sectionId}`);
      }
      return;
    }

    navigate(path);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/vehicles?search=${encodeURIComponent(q)}` : '/vehicles');
  };

  const handleNavButtonKeyDown = (
    e: KeyboardEvent<HTMLElement>,
    item: NavGroupItem
  ) => {
    if (
      (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') &&
      (item.hasMegaMenu || item.subItems?.length)
    ) {
      if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        handleOpenDropdown(item);
      }
    } else if (e.key === 'Escape') {
      setOpenDropdownId(null);
      setActiveSubFlyoutLabel(null);
    }
  };

  const surfaceClass =
    scrollState.isScrolled || openDropdownId || searchOpen || overlayOpen
      ? 'bg-[#08090B]/90 backdrop-blur-lg text-white border-b border-white/12 shadow-[0_12px_36px_rgba(8,9,11,0.32)]'
      : 'bg-[#08090B]/68 backdrop-blur-md text-white border-b border-white/10';

  const megaMenuOpen = openDropdownId === 'inventory';

  return (
    <>
      <header
        ref={headerRef}
        data-nav-surface={scrollState.isScrolled ? 'dark-blurred-scrolled' : 'dark-blurred'}
        data-nav-hidden={scrollState.isHidden ? 'true' : 'false'}
        onFocusCapture={() => setHeaderFocusWithin(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setHeaderFocusWithin(false);
          }
        }}
        className={`fixed top-0 left-0 right-0 z-40 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrollState.isHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'
        } ${surfaceClass}`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <MagneticWrapper maxPull={4}>
            <Link
              to="/"
              className="text-lg font-bold tracking-tight whitespace-nowrap shrink-0 text-white hover:text-[#E85A1B] transition-colors"
            >
              Ultimate Autos NG
            </Link>
          </MagneticWrapper>

          {/* Zone 2: Desktop Single-Line Navigation (Inventory Mega-Menu, Pre-Owned, Buyer Protection, Services, About Us) */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 h-full">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isNavGroupActive(pathname, item);
              const hasDropdown = Boolean(item.hasMegaMenu || (item.subItems && item.subItems.length > 0));
              const isDropdownOpen = openDropdownId === item.id;

              return (
                <div
                  key={item.id}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => {
                    if (hasDropdown) handleOpenDropdown(item, true);
                    else setOpenDropdownId(null);
                  }}
                  onMouseLeave={() => {
                    if (hasDropdown) scheduleHoverClose();
                  }}
                >
                  <MagneticWrapper maxPull={4}>
                    <div className="relative flex items-center gap-1">
                      {item.hasMegaMenu ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (isDropdownOpen && Date.now() - hoverOpenTimeRef.current >= 350) {
                              setOpenDropdownId(null);
                            } else {
                              handleOpenDropdown(item, false);
                            }
                          }}
                          onKeyDown={(e) => handleNavButtonKeyDown(e, item)}
                          aria-expanded={isDropdownOpen}
                          aria-haspopup="true"
                          className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-5 transition-colors cursor-pointer ${
                            isDropdownOpen || active
                              ? 'text-white'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          <span>{item.label}</span>
                          {(active || isDropdownOpen) && (
                            <motion.span
                              layoutId="nav-active-indicator"
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0.01 }
                                  : { type: 'spring', stiffness: 380, damping: 32 }
                              }
                              className="absolute left-0 right-0 bottom-2.5 h-[2px] bg-[#E85A1B]"
                            />
                          )}
                        </button>
                      ) : (
                        <Link
                          to={item.to}
                          onKeyDown={(e) => handleNavButtonKeyDown(e, item)}
                          className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-5 transition-colors ${
                            active ? 'text-white' : 'text-white/80 hover:text-white'
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <motion.span
                              layoutId="nav-active-indicator"
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0.01 }
                                  : { type: 'spring', stiffness: 380, damping: 32 }
                              }
                              className="absolute left-0 right-0 bottom-2.5 h-[2px] bg-[#E85A1B]"
                            />
                          )}
                        </Link>
                      )}

                      {hasDropdown && (
                        <button
                          type="button"
                          onClick={() => {
                            if (isDropdownOpen && Date.now() - hoverOpenTimeRef.current >= 350) {
                              setOpenDropdownId(null);
                            } else {
                              handleOpenDropdown(item, false);
                            }
                          }}
                          onKeyDown={(e) => handleNavButtonKeyDown(e, item)}
                          aria-label={`${item.label} menu`}
                          aria-haspopup="menu"
                          aria-expanded={isDropdownOpen}
                          className="p-1 text-white/75 hover:text-[#E85A1B] transition-colors cursor-pointer"
                        >
                          <AnimatedChevronIcon isOpen={isDropdownOpen} className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </MagneticWrapper>

                  {/* Standard Multi-Level Dropdown for non-mega items */}
                  <AnimatePresence>
                    {!item.hasMegaMenu && item.subItems && item.subItems.length > 0 && isDropdownOpen && (
                      <motion.div
                        role="menu"
                        aria-label={`${item.label} submenu`}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: EASE_LUXURY }}
                        onMouseEnter={cancelHoverClose}
                        onMouseLeave={scheduleHoverClose}
                        className="absolute top-full left-0 mt-0 min-w-[290px] bg-white text-[#101114] border border-black/10 shadow-[0_20px_50px_rgba(8,9,11,0.22)] p-2 z-50"
                      >
                        <div className="space-y-0.5">
                          {item.subItems.map((sub: NavSubItem) => {
                            const hasChildren = Boolean(sub.children && sub.children.length > 0);
                            const isFlyoutOpen = hasChildren && activeSubFlyoutLabel === sub.label;

                            return (
                              <div
                                key={`${sub.label}-${sub.to}`}
                                className="relative"
                                onMouseEnter={() => {
                                  if (hasChildren) {
                                    setActiveSubFlyoutLabel(sub.label);
                                  } else {
                                    setActiveSubFlyoutLabel(null);
                                  }
                                }}
                              >
                                <button
                                  type="button"
                                  role="menuitem"
                                  aria-haspopup={hasChildren ? 'menu' : undefined}
                                  aria-expanded={hasChildren ? isFlyoutOpen : undefined}
                                  onClick={() => handleDestination(sub.to)}
                                  className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                                    isFlyoutOpen
                                      ? 'bg-[#F5F5F3] text-[#101114]'
                                      : 'hover:bg-[#F5F5F3] text-[#101114]'
                                  }`}
                                >
                                  <div>
                                    <span className="block text-sm font-semibold">{sub.label}</span>
                                    {sub.description && (
                                      <span className="block text-xs text-[#6B6E75] mt-0.5">
                                        {sub.description}
                                      </span>
                                    )}
                                  </div>
                                  {hasChildren ? (
                                    <AnimatedChevronIcon
                                      isOpen={isFlyoutOpen}
                                      direction="right"
                                      className="w-3.5 h-3.5 text-[#E85A1B] shrink-0"
                                    />
                                  ) : (
                                    <ArrowRight
                                      className="w-3.5 h-3.5 text-[#6B6E75] shrink-0"
                                      aria-hidden="true"
                                    />
                                  )}
                                </button>

                                {hasChildren && isFlyoutOpen && (
                                  <div
                                    role="menu"
                                    aria-label={sub.label}
                                    className="absolute top-0 left-full ml-1 min-w-[240px] bg-white border border-black/10 shadow-[0_20px_50px_rgba(8,9,11,0.18)] p-2 z-50"
                                  >
                                    {sub.children?.map((child) => (
                                      <button
                                        key={child.to}
                                        type="button"
                                        role="menuitem"
                                        onClick={() => handleDestination(child.to)}
                                        className="w-full text-left px-3.5 py-2.5 hover:bg-[#F5F5F3] transition-colors cursor-pointer"
                                      >
                                        <span className="block text-sm font-semibold text-[#101114]">
                                          {child.label}
                                        </span>
                                        {child.description && (
                                          <span className="block text-xs text-[#6B6E75] mt-0.5">
                                            {child.description}
                                          </span>
                                        )}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Search, Wishlist, Rectangular Outlined "Book A Test Drive" CTA + Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <MagneticWrapper maxPull={4}>
              <button
                type="button"
                onClick={() => {
                  setOpenDropdownId(null);
                  setSearchOpen((prev) => !prev);
                }}
                aria-label="Search inventory"
                aria-expanded={searchOpen}
                className="w-10 h-10 inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <AnimatedSearchIcon isOpen={searchOpen} className="w-4 h-4" />
              </button>
            </MagneticWrapper>

            <MagneticWrapper maxPull={4}>
              <Link
                to="/wishlist"
                aria-label={`Saved wishlist (${wishlistIds.length} vehicles)`}
                className="relative w-10 h-10 inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <AnimatedWishlistIcon hasItems={wishlistIds.length > 0} className="w-4 h-4" />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-[#E85A1B] text-white text-[10px] font-mono font-semibold flex items-center justify-center tabular-nums">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>
            </MagneticWrapper>

            <div className="hidden sm:inline-flex">
              <MagneticWrapper maxPull={4}>
                <Link
                  to="/contact?subject=test-drive"
                  className="inline-flex items-center justify-center px-4 py-2 border border-white/65 text-white text-xs font-semibold hover:bg-white hover:text-[#08090B] transition-colors whitespace-nowrap shrink-0"
                >
                  Book A Test Drive
                </Link>
              </MagneticWrapper>
            </div>

            <div className="lg:hidden inline-flex">
              <MagneticWrapper maxPull={4}>
                <button
                  ref={menuTriggerRef}
                  type="button"
                  onClick={() => {
                    setOpenDropdownId(null);
                    setSearchOpen(false);
                    setOverlayOpen((prev) => !prev);
                  }}
                  aria-label={overlayOpen ? 'Close navigation overlay' : 'Open full navigation menu'}
                  aria-expanded={overlayOpen}
                  className="h-10 px-2.5 inline-flex items-center gap-2 border border-white/25 text-white hover:border-[#E85A1B] hover:text-[#E85A1B] transition-colors cursor-pointer"
                >
                  <MorphingMenuIcon isOpen={overlayOpen} className="w-4 h-4" />
                </button>
              </MagneticWrapper>
            </div>
          </div>
        </div>

        {/* Full-Width White Mega-Menu under Inventory */}
        <AnimatePresence>
          {megaMenuOpen && (
            <NewCarMegaMenu
              onNavigate={handleDestination}
              onMouseEnter={cancelHoverClose}
              onMouseLeave={scheduleHoverClose}
            />
          )}
        </AnimatePresence>

        {/* Inline Animated Search Drawer */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_LUXURY }}
              className="overflow-hidden border-t border-black/10 bg-white text-[#101114]"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-3"
              >
                <label htmlFor="header-search-input" className="sr-only">
                  Search by vehicle make or model
                </label>
                <input
                  id="header-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by make or model (e.g. Lexus, BMW, Mercedes-Benz, Toyota, Acura)..."
                  autoFocus
                  className="flex-1 px-4 py-2.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114] placeholder:text-[#6B6E75] focus:outline-none focus:border-[#101114]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#101114]/70 hover:text-[#101114] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Indicator */}
        <div
          role="progressbar"
          aria-label="Page scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(scrollState.scrollProgress * 100)}
          className="absolute left-0 right-0 bottom-0 h-[2px] bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-[#E85A1B] origin-left will-change-transform"
            style={{
              transform: `scaleX(${scrollState.scrollProgress})`,
              transition: prefersReducedMotion ? 'none' : 'transform 80ms linear',
            }}
          />
        </div>
      </header>

      {/* Full-Screen Clip-Path Overlay Navigation */}
      <FullScreenNavOverlay
        isOpen={overlayOpen}
        onClose={() => setOverlayOpen(false)}
        currentPath={pathname}
        siteContent={siteContent}
        wishlistCount={wishlistIds.length}
        compareCount={compareIds.length}
        triggerRef={menuTriggerRef}
      />
    </>
  );
}
