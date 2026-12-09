import { useState } from 'react';
import {
  Sparkles,
  ArrowDown,
  ArrowRight,
  ClipboardCheck,
  FilePenLine,
  LayoutGrid,
  MessagesSquare,
  Clock,
} from 'lucide-react';
import {
  ACADEMY_IMAGES,
  getCategoryList,
  getGalleryItems,
  getPrograms,
  type CategoryId,
  type ProgramId,
} from '../data/academyData';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { AcademyImage } from '../components/AcademyImage';
import { CategoryIcon } from '../components/CategoryIcon';
import type { AppRoute } from '../components/Header';

interface HomePageProps {
  lang: Language;
  onNavigate: (
    route: AppRoute,
    options?: { category?: CategoryId; programId?: ProgramId; sectionId?: string }
  ) => void;
  onOpenRegistrationModal: (programId?: ProgramId) => void;
}

const PARENT_ICONS = [
  ClipboardCheck,
  FilePenLine,
  LayoutGrid,
  MessagesSquare,
  Clock,
];

export function HomePage({
  lang,
  onNavigate,
  onOpenRegistrationModal,
}: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | CategoryId>('all');
  const t = TRANSLATIONS[lang];
  const categoryList = getCategoryList(lang);
  const programs = getPrograms(lang);
  const galleryItems = getGalleryItems(lang);

  const filterTabs: { id: 'all' | CategoryId; label: string }[] = [
    { id: 'all', label: t.home.filterAll },
    ...categoryList.map((c) => ({ id: c.id, label: c.title })),
  ];

  const filteredPrograms =
    activeFilter === 'all'
      ? programs
      : programs.filter((p) => p.category === activeFilter);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-on-primary py-8 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-surface/10 border border-secondary/40">
              <Sparkles className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="font-label text-[12px] font-semibold text-on-primary">
                {t.home.heroKicker}
              </span>
            </div>

            <h1 className="font-display text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] tracking-[-0.25px] lg:tracking-[-0.5px] font-bold text-on-primary text-balance">
              {t.home.heroTitle}
            </h1>

            <p className="font-body text-[18px] leading-[28px] text-silver max-w-prose text-pretty">
              {t.home.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('catalogue-activites')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap"
              >
                <span>{t.home.heroExploreBtn}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('accompagnement')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] border border-silver/40 text-on-primary font-label text-[14px] font-semibold hover:bg-surface/10 transition-colors duration-150 whitespace-nowrap"
              >
                <span>{t.home.heroDiscoverBtn}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-[24px] overflow-hidden border border-secondary/30 shadow-xl bg-surface">
              <AcademyImage
                src={ACADEMY_IMAGES.hero}
                alt={t.home.heroImageAlt}
                fallbackLabel={t.brand.name}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="bg-surface text-on-surface p-4 flex items-center justify-between gap-4 border-t border-outline-variant">
                <div>
                  <p className="font-title text-[16px] font-bold text-on-surface">
                    {t.home.heroStatsTitle}
                  </p>
                  <p className="font-body text-[12px] font-semibold text-on-surface-variant">
                    {t.home.heroStatsSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('categories')}
                  className="inline-flex items-center gap-1 font-label text-[14px] font-semibold text-primary hover:text-secondary transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.home.heroSeeAll}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Categories Visual Strip */}
      <section className="bg-surface-container py-8 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] font-bold text-on-surface">
                {t.home.categoriesTitle}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mt-1">
                {t.home.categoriesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('categories')}
              className="inline-flex items-center gap-1 font-label text-[14px] font-semibold text-primary hover:underline self-start md:self-auto whitespace-nowrap"
            >
              <span>{t.home.categoriesExploreLink}</span>
              <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {categoryList.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate('categories', { category: cat.id })}
                className={`flex flex-col text-start p-6 bg-surface rounded-[16px] border border-outline-variant ${cat.borderHoverClass} transition-colors duration-150 gap-2 h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`px-3 py-1 rounded-full ${cat.badgeClass} font-label text-[12px] font-semibold whitespace-nowrap`}
                  >
                    {cat.title}
                  </span>
                  <CategoryIcon
                    categoryId={cat.id}
                    className={`w-5 h-5 ${cat.iconColorClass} shrink-0`}
                  />
                </div>
                <h3 className="font-title text-[16px] font-bold text-on-surface mt-1">
                  {cat.shortSubtitle}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant flex-1">
                  {cat.stripDescription}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Activities Catalog */}
      <section id="catalogue-activites" className="py-8 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] font-bold text-on-surface">
                {t.home.catalogTitle}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mt-1 max-w-prose">
                {t.home.catalogSubtitle}
              </p>
            </div>
            <span className="font-mono text-[13px] font-medium tabular-nums text-on-surface-variant bg-surface-container px-3 py-1.5 rounded-full border border-outline-variant self-start whitespace-nowrap">
              {t.home.catalogCount(filteredPrograms.length)}
            </span>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.home.filterAriaLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-full font-label text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Program Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredPrograms.map((p) => (
              <article
                key={p.id}
                className="flex flex-col bg-surface rounded-[16px] border border-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-150 h-full"
              >
                <div className="relative aspect-[16/10] bg-surface-container overflow-hidden">
                  <AcademyImage
                    src={p.image}
                    alt={p.title}
                    fallbackLabel={p.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 start-3 px-3 py-1 rounded-full ${p.badgeClass} font-label text-[12px] font-semibold shadow-sm`}
                  >
                    {p.categoryLabel}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-6 gap-4">
                  <header className="flex flex-col gap-1">
                    <h3 className="font-title text-[20px] leading-[28px] font-bold text-on-surface">
                      {p.title}
                    </h3>
                    <div className="flex flex-col gap-1 font-label text-[12px] font-semibold text-on-surface-variant">
                      <span>{p.age}</span>
                      <span>{p.schedule}</span>
                      <span className="text-cat-soutien">{p.availability}</span>
                    </div>
                  </header>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant flex-1">
                    {p.shortDescription}
                  </p>
                  <footer className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-3 border-t border-outline-variant">
                    <button
                      type="button"
                      onClick={() => onNavigate('program-detail', { programId: p.id })}
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-[10px] bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-on-primary-container transition-colors duration-150 text-center whitespace-nowrap"
                    >
                      {t.home.discoverProgramBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenRegistrationModal(p.id)}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap"
                    >
                      {t.home.registerChildBtn}
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Experience Section */}
      <section
        id="accompagnement"
        className="py-8 lg:py-16 bg-surface-container border-y border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] font-bold text-on-surface text-balance">
              {t.home.parentTitle}
            </h2>
            <p className="font-body text-[18px] leading-[28px] text-on-surface-variant mt-2 text-pretty">
              {t.home.parentSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {t.home.parentCards.map((card, idx) => {
              const Icon = PARENT_ICONS[idx] || ClipboardCheck;
              return (
                <article
                  key={card.title}
                  className="flex flex-col p-6 bg-surface rounded-[16px] border border-outline-variant shadow-sm gap-2 h-full"
                >
                  <header className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                    <h3 className="font-title text-[16px] font-bold text-on-surface">
                      {card.title}
                    </h3>
                  </header>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant max-w-prose">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activities & Workshops Gallery */}
      <section id="galerie" className="py-8 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] font-bold text-on-surface">
                {t.home.galleryTitle}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mt-1">
                {t.home.gallerySubtitle}
              </p>
            </div>
            <span className="font-label text-[12px] font-semibold text-on-surface-variant bg-surface-container px-3 py-1.5 rounded-full border border-outline-variant self-start whitespace-nowrap">
              {t.home.galleryBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <figure
                key={item.id}
                onClick={() => onNavigate('categories', { category: item.category })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('categories', { category: item.category });
                  }
                }}
                className="group rounded-[16px] overflow-hidden border border-outline-variant bg-surface-container-low cursor-pointer hover:border-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="overflow-hidden aspect-[16/10] bg-surface-container">
                  <AcademyImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <figcaption className="p-4 flex items-center justify-between gap-2">
                  <span className="font-title text-[16px] font-bold text-on-surface">
                    {item.title}
                  </span>
                  <span
                    className={`font-label text-[12px] font-semibold ${item.tagClass} px-2.5 py-1 rounded-full whitespace-nowrap shrink-0`}
                  >
                    {item.tag}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
