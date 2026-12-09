import { useState } from 'react';
import { CalendarPlus, ArrowLeft, Menu, X, Globe } from 'lucide-react';
import { ACADEMY_IMAGES, type ProgramId } from '../data/academyData';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { AcademyImage } from './AcademyImage';

export type AppRoute = 'home' | 'categories' | 'program-detail' | 'inscription';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: () => void;
  currentRoute: AppRoute;
  onNavigate: (
    route: AppRoute,
    options?: { sectionId?: string; preselectedProgramId?: ProgramId | '' }
  ) => void;
  onOpenModal?: () => void;
  currentProgramId?: ProgramId;
}

export function Header({
  lang,
  onToggleLanguage,
  currentRoute,
  onNavigate,
  onOpenModal,
  currentProgramId,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleNavClick = (route: AppRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId ? { sectionId } : undefined);
  };

  return (
    <header className="sticky top-0 z-40 bg-primary text-on-primary border-b border-silver/20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 shrink-0 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-[10px]"
        >
          <AcademyImage
            src={ACADEMY_IMAGES.logo}
            alt={t.brand.logoAlt}
            variant="logo"
            className="w-11 h-11 rounded-[10px] object-cover border border-secondary/40 shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-base sm:text-[20px] font-bold text-on-primary leading-tight whitespace-nowrap">
              {t.brand.name}
            </span>
            <span className="hidden sm:block font-label text-[12px] font-semibold text-silver whitespace-nowrap">
              {t.brand.subtitle}
            </span>
          </div>
        </button>

        <nav aria-label={t.nav.ariaLabel} className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentRoute === 'home'
                ? 'text-secondary border-b-2 border-secondary pb-1'
                : 'text-on-primary hover:text-secondary pb-1 border-b-2 border-transparent'
            }`}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('categories')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentRoute === 'categories'
                ? 'text-secondary border-b-2 border-secondary pb-1'
                : 'text-on-primary hover:text-secondary pb-1 border-b-2 border-transparent'
            }`}
          >
            {t.nav.activities}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('program-detail')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentRoute === 'program-detail'
                ? 'text-secondary border-b-2 border-secondary pb-1'
                : 'text-on-primary hover:text-secondary pb-1 border-b-2 border-transparent'
            }`}
          >
            {t.nav.programs}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'galerie')}
            className="font-label text-[14px] font-semibold whitespace-nowrap shrink-0 text-on-primary hover:text-secondary transition-colors duration-150 pb-1 border-b-2 border-transparent"
          >
            {t.nav.gallery}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'accompagnement')}
            className="font-label text-[14px] font-semibold whitespace-nowrap shrink-0 text-on-primary hover:text-secondary transition-colors duration-150 pb-1 border-b-2 border-transparent"
          >
            {t.nav.parents}
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={lang === 'fr' ? 'Passer en arabe' : 'التبديل إلى الفرنسية'}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-[10px] border border-silver/30 text-on-primary font-label text-[13px] font-semibold hover:border-secondary hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.switchLangLabel}</span>
          </button>

          {currentRoute === 'inscription' ? (
            <button
              type="button"
              onClick={() => handleNavClick('categories')}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-[10px] border border-silver/40 text-on-primary font-label text-[14px] font-semibold hover:bg-surface/10 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              <span>{t.nav.backToActivities}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (currentRoute === 'home' && onOpenModal) {
                  onOpenModal();
                } else {
                  onNavigate('inscription', {
                    preselectedProgramId: currentProgramId || '',
                  });
                }
              }}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <CalendarPlus className="hidden sm:inline-block w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.registerBtn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-surface/10 text-on-primary hover:bg-surface/20 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-silver/20 bg-primary px-4 py-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`text-start font-label text-[14px] font-semibold py-1.5 ${
              currentRoute === 'home' ? 'text-secondary' : 'text-on-primary'
            }`}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('categories')}
            className={`text-start font-label text-[14px] font-semibold py-1.5 ${
              currentRoute === 'categories' ? 'text-secondary' : 'text-on-primary'
            }`}
          >
            {t.nav.activities}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('program-detail')}
            className={`text-start font-label text-[14px] font-semibold py-1.5 ${
              currentRoute === 'program-detail' ? 'text-secondary' : 'text-on-primary'
            }`}
          >
            {t.nav.programs}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'galerie')}
            className="text-start font-label text-[14px] font-semibold py-1.5 text-on-primary"
          >
            {t.nav.gallery}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'accompagnement')}
            className="text-start font-label text-[14px] font-semibold py-1.5 text-on-primary"
          >
            {t.nav.parents}
          </button>
        </div>
      )}
    </header>
  );
}
