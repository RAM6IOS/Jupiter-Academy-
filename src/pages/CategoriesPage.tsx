import { ArrowDown } from 'lucide-react';
import {
  getCategories,
  getCategoryList,
  getPrograms,
  type CategoryId,
  type ProgramId,
} from '../data/academyData';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { AcademyImage } from '../components/AcademyImage';
import type { AppRoute } from '../components/Header';

interface CategoriesPageProps {
  lang: Language;
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onNavigate: (
    route: AppRoute,
    options?: { programId?: ProgramId; preselectedProgramId?: ProgramId | '' }
  ) => void;
}

export function CategoriesPage({
  lang,
  selectedCategory,
  onSelectCategory,
  onNavigate,
}: CategoriesPageProps) {
  const t = TRANSLATIONS[lang];
  const categories = getCategories(lang);
  const categoryList = getCategoryList(lang);
  const programs = getPrograms(lang);

  const cat = categories[selectedCategory] || categories.langues;
  const categoryPrograms = programs.filter((p) => p.category === cat.id);

  const scrollToPrograms = () => {
    const el = document.getElementById('cat-programs');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Category Switcher Bar */}
      <section className="bg-surface-container border-b border-outline-variant py-4">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t.categoriesPage.chooseCategoryAria}
            className="flex flex-wrap items-center gap-2"
          >
            {categoryList.map((item) => {
              const isSelected = item.id === cat.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(item.id)}
                  className={`px-4 py-2 rounded-full font-label text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface text-on-surface-variant border border-outline-variant hover:bg-surface-container-high'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[13px] font-medium text-on-surface-variant whitespace-nowrap">
            {t.categoriesPage.editableBadge}
          </span>
        </div>
      </section>

      {/* Category Identity Hero */}
      <section className={`py-8 lg:py-16 border-b border-outline-variant ${cat.heroBgClass}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span
              className={`self-start px-3 py-1.5 rounded-full font-label text-[12px] font-semibold ${cat.badgeClass} border border-outline-variant`}
            >
              {cat.badge}
            </span>
            <h1 className="font-display text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] font-bold text-on-surface text-balance">
              {cat.title}
            </h1>
            <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
              {cat.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={scrollToPrograms}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-on-primary-container transition-colors duration-150 whitespace-nowrap"
              >
                <span>{t.categoriesPage.viewProgramsBtn}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigate('inscription', {
                    preselectedProgramId: categoryPrograms[0]?.id || '',
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap"
              >
                <span>{t.categoriesPage.registerChildBtn}</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <AcademyImage
              src={cat.image}
              alt={cat.title}
              fallbackLabel={cat.title}
              className="w-full aspect-[16/10] object-cover rounded-[24px] border border-outline-variant shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Programs in Category */}
      <section id="cat-programs" className="py-8 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-6">
          <div>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] font-bold text-on-surface">
              {t.categoriesPage.programsTitle}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mt-1">
              {t.categoriesPage.programsSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {categoryPrograms.map((p) => (
              <article
                key={p.id}
                className="flex flex-col bg-surface rounded-[16px] border border-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-150 h-full"
              >
                <div className="relative aspect-[16/10] bg-surface-container overflow-hidden">
                  <AcademyImage
                    src={cat.image}
                    alt={p.title}
                    fallbackLabel={p.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 start-3 px-3 py-1 rounded-full ${cat.badgeClass} font-label text-[12px] font-semibold shadow-sm`}
                  >
                    {cat.title}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-6 gap-4">
                  <header className="flex flex-col gap-1">
                    <h3 className="font-title text-[20px] leading-[28px] font-bold text-on-surface">
                      {p.title}
                    </h3>
                    <div className="flex flex-col gap-1 font-label text-[12px] font-semibold text-on-surface-variant">
                      <span>{p.ageDetail}</span>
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
                      {t.categoriesPage.discoverProgramBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('inscription', { preselectedProgramId: p.id })
                      }
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 text-center whitespace-nowrap"
                    >
                      {t.categoriesPage.registerChildBtn}
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
