import {useState} from 'react';
import {CheckCircle2, FileText, Layers, ShieldCheck} from 'lucide-react';

interface SampleBrief {
  id: string;
  tabLabel: string;
  category: string;
  title: string;
  deliverable: string;
  skillsPracticed: string;
  steps: string[];
}

const SAMPLE_BRIEFS: SampleBrief[] = [
  {
    id: 'content',
    tabLabel: 'Content Brief',
    category: 'Content Creation',
    title: 'Student Guide: Campus Budgeting Tips',
    deliverable: '350-word structured draft in Google Docs',
    skillsPracticed: 'Writing clarity · Research · Tone alignment',
    steps: [
      'Read target audience tone & word-count rules',
      'Draft 3 practical tips with clear headings',
      'Verify grammar and submit before deadline',
    ],
  },
  {
    id: 'testing',
    tabLabel: 'App Feedback',
    category: 'App Testing & Tech',
    title: 'Mobile Sign-Up Usability Review',
    deliverable: '5-point observation log + annotated screenshots',
    skillsPracticed: 'Observation · Problem solving · Digital literacy',
    steps: [
      'Walk through onboarding screens on smartphone',
      'Note confusing labels or layout overlap',
      'Submit structured checklist in app workflow',
    ],
  },
  {
    id: 'design',
    tabLabel: 'Design Concept',
    category: 'Design & Creative Work',
    title: 'Workshop Announcement Post',
    deliverable: 'Square social graphic (PNG + editable link)',
    skillsPracticed: 'Visual hierarchy · Brand palette · Layout',
    steps: [
      'Apply provided brand colors and legible font scale',
      'Include event date, title, and clear callout',
      'Export cleanly and upload for brand review',
    ],
  },
];

export function HeroMockup() {
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_BRIEFS[0].id);
  const activeBrief = SAMPLE_BRIEFS.find((item) => item.id === selectedId) ?? SAMPLE_BRIEFS[0];

  return (
    <div
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6"
      aria-label="Interactive illustration of a Funngro project workflow"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <Layers className="h-4 w-4 text-[#047857]" aria-hidden="true" />
            <span>Teenlancer Project Workspace</span>
          </div>
          <span className="text-xs text-slate-500">Illustrative workflow</span>
        </div>

        {/* Interactive switcher */}
        <div
          role="tablist"
          aria-label="Sample project brief previews"
          className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1"
        >
          {SAMPLE_BRIEFS.map((brief) => {
            const isSelected = brief.id === activeBrief.id;
            return (
              <button
                key={brief.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(brief.id)}
                className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-medium transition-colors duration-150 truncate ${
                  isSelected
                    ? 'bg-white text-[#0F172A] shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {brief.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Selected Brief Detail */}
        <div className="mt-5">
          <p className="text-xs font-medium text-[#047857]">
            {activeBrief.category} <span aria-hidden="true">·</span> Illustrative example
          </p>
          <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
            {activeBrief.title}
          </h3>

          <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
            <div className="flex items-start gap-2.5">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              <div>
                <span className="font-medium text-slate-900">Deliverable: </span>
                <span className="text-slate-600">{activeBrief.deliverable}</span>
              </div>
            </div>
            <div className="text-xs text-slate-500">
              <span className="font-medium text-slate-700">Skills practiced: </span>
              {activeBrief.skillsPracticed}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold text-slate-700">Submission checklist</p>
            <ul className="mt-2.5 space-y-2">
              {activeBrief.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-0.5 font-display text-xs font-semibold tabular-nums text-[#047857]">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#047857]" aria-hidden="true" />
          <span>Reviewed against brief before approval</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium text-[#047857]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Ages 14–25</span>
        </div>
      </div>
    </div>
  );
}
