import {ArrowRight, ArrowUpRight, Check, Shield} from 'lucide-react';
import {motion} from 'motion/react';
import {CategoryIcon} from '../components/CategoryIcon';
import {FaqAccordion} from '../components/FaqAccordion';
import {HeroMockup} from '../components/HeroMockup';
import {
  FAQ_ITEMS,
  OFFICIAL_LINKS,
  OPPORTUNITY_CATEGORIES,
  STUDENT_BENEFITS,
  TEENLANCER_JOURNEY,
  TRUST_VALUE_STATEMENTS,
  VERIFIED_PLATFORM_FACTS,
} from '../data/content';
import {AppLink} from '../lib/router';

export function Home() {
  const featuredFaqs = FAQ_ITEMS.filter((item) => item.featuredOnHome);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-sm font-semibold text-[#047857]">
                Teenlancer Platform <span aria-hidden="true">·</span> Real-World Student Projects
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.65rem)] font-extrabold leading-[1.1] tracking-tight text-[#0F172A]">
                Your Skills. Your First Project. Your Future.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Discover opportunities to put your skills into action, learn through real projects, and build practical
                experience with Funngro.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#047857] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#065F46] whitespace-nowrap shrink-0"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <AppLink
                  to="/how-it-works"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <span>See How It Works</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-slate-500">
                Free to join for students aged 14–25. Project availability, eligibility, and rewards depend on individual
                company briefs.
              </p>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-6"
            >
              <HeroMockup />
            </motion.div>
          </div>

          {/* Verified Facts Strip below Hero Split */}
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_PLATFORM_FACTS.map((fact) => (
              <div key={fact.label} className="bg-slate-50 p-5">
                <p className="text-xs font-medium text-slate-500">{fact.label}</p>
                <p className="mt-1 font-display text-base font-bold text-[#0F172A] tabular-nums">{fact.value}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{fact.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Core Value / Trust Section */}
      <section aria-labelledby="trust-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="trust-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Built for students, transparent for parents and companies
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Funngro gives young learners a structured path to practice skills on real briefs—without upfront fees or
              unrealistic promises.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRUST_VALUE_STATEMENTS.map((item) => (
              <div
                key={item.index}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <span className="font-display text-sm font-semibold tabular-nums text-[#047857]">
                    {item.index}.
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-100/80 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-bold text-[#0F172A]">
                  Parent and guardian guidance welcome
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  Review safety guidelines, privacy practices, and project expectations before starting.
                </p>
              </div>
            </div>
            <AppLink
              to="/how-it-works#guidance"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] whitespace-nowrap shrink-0"
            >
              <span>Read safety guidance</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* 3. Opportunity Categories (Asymmetric Bento Grid) */}
      <section id="categories" aria-labelledby="categories-heading" className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2
                id="categories-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Explore project categories on Funngro
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Choose areas that fit what you enjoy—whether writing, creative design, digital campaigns, or testing new
                products.
              </p>
            </div>
            <AppLink
              to="/how-it-works#categories-detail"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] whitespace-nowrap shrink-0"
            >
              <span>See illustrative examples</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
            {OPPORTUNITY_CATEGORIES.map((category, idx) => {
              const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <article
                  key={category.id}
                  className={`${spanClass} flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors duration-150 hover:border-slate-300`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#047857]">
                        <CategoryIcon name={category.iconName} />
                      </div>
                      <span className="font-display text-xs font-semibold tabular-nums text-slate-500">
                        {category.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-[#0F172A]">{category.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{category.shortDescription}</p>
                  </div>

                  <p className="mt-5 border-t border-slate-200 pt-3.5 text-xs text-slate-500">
                    {category.focusSkills.join(' · ')}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Practical Student Benefits */}
      <section aria-labelledby="benefits-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 id="benefits-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Practical benefits that last beyond pocket money
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Working on structured briefs helps students transition smoothly from classroom exercises to real
                professional expectations.
              </p>

              <div className="mt-6">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <span>Explore Official Platform</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white lg:col-span-7">
              {STUDENT_BENEFITS.map((benefit) => (
                <div key={benefit.index} className="flex items-start gap-4 p-5 sm:p-6">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#047857]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F172A]">
                      <span className="mr-2 tabular-nums text-[#047857]">{benefit.index}.</span>
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works Preview */}
      <section aria-labelledby="journey-preview-heading" className="border-y border-slate-200 bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 id="journey-preview-heading" className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                How the Teenlancer journey works
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                A straightforward five-step path from exploring eligibility to submitting work and growing your
                experience.
              </p>
            </div>
            <AppLink
              to="/how-it-works"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
            >
              <span>Full Step-by-Step Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEENLANCER_JOURNEY.map((step) => (
              <li
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
              >
                <div>
                  <span className="font-display text-sm font-bold tabular-nums text-[#34D399]">
                    Step {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. FAQ Preview */}
      <section aria-labelledby="faq-preview-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="faq-preview-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Common questions
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Clear answers for students, parents, and first-time visitors.
              </p>
            </div>
            <AppLink
              to="/how-it-works#faq"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] whitespace-nowrap shrink-0"
            >
              <span>View all FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="mt-8">
            <FaqAccordion items={featuredFaqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
