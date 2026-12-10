import {ArrowUpRight} from 'lucide-react';
import {OFFICIAL_LINKS} from '../data/content';
import {AppLink} from '../lib/router';
import {BrandLogo} from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <AppLink to="/" className="inline-block rounded-md focus-visible:outline-emerald-400">
              <BrandLogo inverted />
            </AppLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Funngro connects students and young Teenlancers with structured project opportunities to apply their
              skills, learn workplace habits, and build practical experience.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Operated by {OFFICIAL_LINKS.companyLegalName}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <AppLink to="/" className="text-slate-300 transition-colors hover:text-white">
                  Home
                </AppLink>
              </li>
              <li>
                <AppLink to="/how-it-works" className="text-slate-300 transition-colors hover:text-white">
                  How It Works
                </AppLink>
              </li>
              <li>
                <AppLink to="/#categories" className="text-slate-300 transition-colors hover:text-white">
                  Opportunity Categories
                </AppLink>
              </li>
              <li>
                <AppLink to="/how-it-works#guidance" className="text-slate-300 transition-colors hover:text-white">
                  Guidance &amp; Trust
                </AppLink>
              </li>
              <li>
                <AppLink to="/how-it-works#faq" className="text-slate-300 transition-colors hover:text-white">
                  Frequently Asked Questions
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white">Official Destinations</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>Official Funngro Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>Funngro App on Google Play</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>Funngro App on Apple App Store</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.supportEmail}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Support &amp; Safety: {OFFICIAL_LINKS.supportAddress}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Funngro Website Revamp. Official brand details belong to {OFFICIAL_LINKS.companyLegalName}.</p>
          <p>
            Please verify active terms, eligibility, and privacy policies directly on{' '}
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-slate-600 underline-offset-4 hover:text-white"
            >
              funngro.com
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
