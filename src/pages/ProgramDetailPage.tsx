import {
  CalendarPlus,
  Target,
  BookOpenText,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
  Users,
  Clock,
  CalendarCheck,
} from 'lucide-react';
import { getPrograms, type CategoryId, type ProgramId } from '../data/academyData';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { AcademyImage } from '../components/AcademyImage';
import type { AppRoute } from '../components/Header';

interface ProgramDetailPageProps {
  lang: Language;
  selectedProgramId: ProgramId;
  onSelectProgram: (programId: ProgramId) => void;
  onNavigate: (
    route: AppRoute,
    options?: { category?: CategoryId; preselectedProgramId?: ProgramId | '' }
  ) => void;
}

export function ProgramDetailPage({
  lang,
  selectedProgramId,
  onSelectProgram,
  onNavigate,
}: ProgramDetailPageProps) {
  const t = TRANSLATIONS[lang];
  const programs = getPrograms(lang);
  const program = programs.find((p) => p.id === selectedProgramId) || programs[0];

  return (
    <>
      {/* Breadcrumb & Program Switcher */}
      <section className="bg-surface-container border-b border-outline-variant py-4">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <nav
            aria-label={t.programDetail.breadcrumbAria}
            className="flex flex-wrap items-center gap-2 font-label text-[12px] font-semibold text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary transition-colors"
            >
              {t.programDetail.homeCrumb}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('categories', { category: program.category })}
              className="hover:text-primary transition-colors"
            >
              {program.categoryLabel}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">{program.title}</span>
          </nav>

          <label className="flex items-center gap-2">
            <span className="font-label text-[12px] font-semibold text-on-surface-variant shrink-0">
              {t.programDetail.switchProgramLabel}
            </span>
            <select
              value={program.id}
              onChange={(e) => onSelectProgram(e.target.value as ProgramId)}
              className="rounded-[10px] border border-outline-variant bg-surface px-3 py-1.5 font-label text-[12px] font-semibold text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
            >
              {programs.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.fullTitle}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Program Hero */}
      <section className="py-8 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span
              className={`self-start px-3 py-1.5 rounded-full font-label text-[12px] font-semibold ${program.badgeClass}`}
            >
              {program.categoryLabel}
            </span>
            <h1 className="font-display text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] font-bold text-on-surface text-balance">
              {program.title}
            </h1>
            <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
              {program.detailDescription}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  onNavigate('inscription', { preselectedProgramId: program.id })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.programDetail.registerChildBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('categories', { category: program.category })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] border border-outline-variant bg-surface text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors duration-150 whitespace-nowrap"
              >
                <span>{t.programDetail.viewAllProgramsBtn}</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <AcademyImage
              src={program.image}
              alt={program.title}
              fallbackLabel={program.title}
              className="w-full aspect-[16/10] object-cover rounded-[24px] border border-outline-variant shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Main Detail Content & Sticky Registration Sidebar */}
      <section className="py-8 lg:py-16 bg-surface-container">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 columns */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Learning Objectives */}
            <div className="bg-surface rounded-[16px] border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                  {t.programDetail.objectivesTitle}
                </h2>
              </div>
              <ul className="flex flex-col gap-2 font-body text-[15px] leading-[24px] text-on-surface-variant">
                {program.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-secondary mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Activities & Learning Content */}
            <div className="bg-surface rounded-[16px] border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <BookOpenText className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                  {t.programDetail.contentTitle}
                </h2>
              </div>
              <ul className="flex flex-col gap-2 font-body text-[15px] leading-[24px] text-on-surface-variant">
                {program.content.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ArrowRight
                      className="w-4 h-4 text-primary mt-1 shrink-0 rtl:rotate-180"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div className="bg-surface rounded-[16px] border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                  {t.programDetail.faqTitle}
                </h2>
              </div>
              <div className="flex flex-col gap-2">
                {t.programDetail.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    className="rounded-[10px] border border-outline-variant p-4 bg-surface-container-low"
                    open={idx === 0}
                  >
                    <summary className="font-title text-[16px] font-bold text-on-surface cursor-pointer">
                      {faq.question}
                    </summary>
                    <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mt-2">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 columns: Practical Information */}
          <aside className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="bg-surface rounded-[16px] border border-outline-variant p-6 shadow-sm flex flex-col gap-4">
              <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                {t.programDetail.practicalInfoTitle}
              </h2>

              <div className="flex flex-col gap-4 border-t border-outline-variant pt-4">
                <div className="flex items-start gap-2.5">
                  <Users className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-label text-[12px] font-semibold text-on-surface-variant">
                      {t.programDetail.ageLabel}
                    </p>
                    <p className="font-title text-[16px] font-bold text-on-surface">
                      {program.ageDetail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-label text-[12px] font-semibold text-on-surface-variant">
                      {t.programDetail.scheduleLabel}
                    </p>
                    <p className="font-title text-[16px] font-bold text-on-surface">
                      {program.scheduleDetail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CalendarCheck
                    className="w-5 h-5 text-cat-soutien mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-[12px] font-semibold text-on-surface-variant">
                      {t.programDetail.registrationLabel}
                    </p>
                    <p className="font-title text-[16px] font-bold text-on-surface">
                      {program.regInfo}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate('inscription', { preselectedProgramId: program.id })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.programDetail.registerChildBtn}</span>
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
