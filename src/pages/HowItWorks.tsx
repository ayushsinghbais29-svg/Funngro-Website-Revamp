import {useState} from 'react';
import {ArrowRight, ArrowUpRight, CheckCircle2, ShieldAlert} from 'lucide-react';
import {motion} from 'motion/react';
import {CategoryIcon} from '../components/CategoryIcon';
import {FaqAccordion} from '../components/FaqAccordion';
import {
  DEVELOPED_SKILLS,
  FAQ_ITEMS,
  GUIDANCE_AND_TRUST_POINTS,
  OFFICIAL_LINKS,
  OPPORTUNITY_CATEGORIES,
  TEENLANCER_JOURNEY,
} from '../data/content';

export function HowItWorks() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? OPPORTUNITY_CATEGORIES
      : OPPORTUNITY_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <div>
      {/* 1. Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <p className="text-sm font-semibold text-[#047857]">
                Teenlancer Guide <span aria-hidden="true">·</span> Step-by-Step Overview
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#0F172A]">
                Turn What You Know Into Real-World Experience.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Follow a clear path from exploring opportunities to completing projects, learning new skills, and
                growing your experience.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#047857] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#065F46] whitespace-nowrap shrink-0"
                >
                  <span>Get Started on Funngro</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#steps"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <span>Jump to 5-Step Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                <span className="font-medium text-slate-700">Official mobile apps:</span>
                <a
                  href={OFFICIAL_LINKS.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#047857] underline decoration-emerald-700/40 underline-offset-4 hover:text-[#065F46]"
                >
                  <span>Google Play (Android)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL_LINKS.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#047857] underline decoration-emerald-700/40 underline-offset-4 hover:text-[#065F46]"
                >
                  <span>App Store (iOS)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Quick Road Overview Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-5">
              <div>
                <h2 className="font-display text-base font-bold text-[#0F172A]">At a glance: The 5 stages</h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Every opportunity follows a structured, review-backed cycle.
                </p>
              </div>

              <ol className="mt-5 space-y-3 border-t border-slate-200 pt-5">
                {TEENLANCER_JOURNEY.map((step) => (
                  <li key={step.number} className="flex items-start gap-3">
                    <span className="mt-0.5 font-display text-xs font-bold tabular-nums text-[#047857]">
                      {step.number}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">{step.title}</p>
                      <p className="text-xs text-slate-600">{step.summary}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Always verify active requirements inside the official Funngro app before starting a task.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Step-by-Step Journey */}
      <section id="steps" aria-labelledby="steps-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="steps-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Step-by-step Teenlancer journey
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Each stage builds practical habits—reading briefs carefully, communicating clearly, and delivering on
              time.
            </p>
          </div>

          <ol className="mt-10 space-y-5">
            {TEENLANCER_JOURNEY.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-12 md:p-8"
              >
                <div className="md:col-span-5">
                  <span className="font-display text-sm font-bold tabular-nums text-[#047857]">
                    Step {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">{step.title}</h3>
                  <p className="mt-2 text-sm font-medium text-slate-700">{step.summary}</p>
                </div>

                <div className="md:col-span-7 md:border-l md:border-slate-200 md:pl-8">
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{step.detail}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {step.checklist.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Detailed Project Categories with Interactive Filter */}
      <section
        id="categories-detail"
        aria-labelledby="categories-detail-heading"
        className="border-y border-slate-200 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="categories-detail-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Project categories &amp; illustrative examples
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore the kinds of projects available across Funngro. Sample tasks below are clearly marked as
              illustrative examples to show what typical briefs involve.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter project categories"
            className="mt-8 flex flex-wrap items-center gap-2 rounded-xl bg-slate-100 p-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                selectedCategory === 'all'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              All Categories
            </button>
            {OPPORTUNITY_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    active ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleCategories.map((category) => (
              <article
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#047857]">
                        <CategoryIcon name={category.iconName} />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0F172A]">{category.name}</h3>
                    </div>
                    <span className="font-display text-xs font-semibold tabular-nums text-slate-500">
                      {category.index}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{category.detailedDescription}</p>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-sm leading-relaxed text-slate-600">{category.illustrativeExample}</p>
                  <p className="mt-3 text-xs font-medium text-[#047857]">
                    Focus skills: {category.focusSkills.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Skills Students Can Develop */}
      <section aria-labelledby="skills-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="skills-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Skills students can develop over time
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Different briefs exercise different capabilities—completing varied projects helps strengthen these core
              workplace skills gradually.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEVELOPED_SKILLS.map((skill) => (
              <div key={skill.name} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#0F172A]">{skill.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{skill.description}</p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">{skill.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Guidance and Trust */}
      <section
        id="guidance"
        aria-labelledby="guidance-heading"
        className="border-y border-slate-200 bg-slate-100/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>Safety &amp; Responsible Participation</span>
              </div>
              <h2 id="guidance-heading" className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Guidance for students and parents
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Real projects work best when expectations are clear and personal safety comes first. Review these core
                practices together before applying for tasks.
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-700">
                <p>
                  Official policies and terms:{' '}
                  <a
                    href={OFFICIAL_LINKS.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#047857] underline decoration-emerald-700/40 underline-offset-4 hover:text-[#065F46]"
                  >
                    funngro.com
                  </a>
                </p>
                <p>
                  Safety or grievance support:{' '}
                  <a
                    href={OFFICIAL_LINKS.supportEmail}
                    className="font-semibold text-[#047857] underline decoration-emerald-700/40 underline-offset-4 hover:text-[#065F46]"
                  >
                    {OFFICIAL_LINKS.supportAddress}
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {GUIDANCE_AND_TRUST_POINTS.map((item) => (
                <div key={item.index} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    <span className="mr-2 tabular-nums text-[#047857]">{item.index}.</span>
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Full FAQ */}
      <section id="faq" aria-labelledby="full-faq-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-left">
            <h2 id="full-faq-heading" className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Verified answers covering eligibility, project selection, payouts, and safety resources.
            </p>
          </div>

          <div className="mt-8">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section aria-labelledby="final-cta-heading" className="border-t border-slate-200 bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 id="final-cta-heading" className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Put Your Skills Into Action?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Explore the opportunities available on Funngro and take the next step in your learning journey.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#047857] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#065F46] whitespace-nowrap shrink-0"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={OFFICIAL_LINKS.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-slate-700 bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <span>Android App</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={OFFICIAL_LINKS.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-slate-700 bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <span>iOS App</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
