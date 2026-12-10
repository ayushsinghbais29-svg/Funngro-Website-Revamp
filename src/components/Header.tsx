import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {OFFICIAL_LINKS} from '../data/content';
import {AppLink, useRouter} from '../lib/router';
import {BrandLogo} from './BrandLogo';

export function Header() {
  const {route} = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [route]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    firstMobileLinkRef.current?.focus();

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    {label: 'Home', to: '/', isActive: route === '/'},
    {label: 'How It Works', to: '/how-it-works', isActive: route === '/how-it-works'},
    {label: 'Categories', to: '/#categories', isActive: false},
    {label: 'FAQ', to: '/how-it-works#faq', isActive: false},
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <AppLink
          to="/"
          aria-label="Funngro Home"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-emerald-700 whitespace-nowrap shrink-0"
        >
          <BrandLogo />
        </AppLink>

        {/* Zone 2: Clean single-line text navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <AppLink
              key={link.label}
              to={link.to}
              aria-current={link.isActive ? 'page' : undefined}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                link.isActive
                  ? 'text-[#047857] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#047857]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {link.label}
            </AppLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={OFFICIAL_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#047857] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#065F46] whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link, idx) => (
              <AppLink
                key={link.label}
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                to={link.to}
                aria-current={link.isActive ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                  link.isActive
                    ? 'bg-emerald-50 text-[#047857] font-semibold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                {link.label}
              </AppLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-4">
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46]"
            >
              <span>Get Started on Funngro</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
