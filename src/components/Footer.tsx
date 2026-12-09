import { ACADEMY_IMAGES, getCategoryList, type CategoryId } from '../data/academyData';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { AcademyImage } from './AcademyImage';
import type { AppRoute } from './Header';

interface FooterProps {
  lang: Language;
  onNavigate: (route: AppRoute, options?: { category?: CategoryId }) => void;
  onOpenModal?: () => void;
  useModalForRegister?: boolean;
}

export function Footer({
  lang,
  onNavigate,
  onOpenModal,
  useModalForRegister = false,
}: FooterProps) {
  const t = TRANSLATIONS[lang];
  const categoryList = getCategoryList(lang);

  return (
    <footer className="bg-primary text-on-primary border-t border-silver/20 py-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <AcademyImage
              src={ACADEMY_IMAGES.logo}
              alt={t.brand.logoAlt}
              variant="logo"
              className="w-10 h-10 rounded-[10px] object-cover shrink-0"
            />
            <span className="font-headline text-[20px] font-bold text-on-primary">
              {t.brand.name}
            </span>
          </div>
          <p className="font-body text-[15px] leading-6 text-silver max-w-xs">
            {t.footer.description}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-[16px] font-bold text-secondary">
            {t.footer.exploreTitle}
          </h3>
          <nav aria-label={t.footer.navAriaLabel} className="flex flex-col gap-1.5 items-start">
            {categoryList.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate('categories', { category: cat.id })}
                className="font-body text-[15px] text-silver hover:text-on-primary transition-colors text-start"
              >
                {cat.id === 'langues' ? t.footer.languesLabel : cat.title}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-[16px] font-bold text-secondary">
            {t.footer.directRegTitle}
          </h3>
          <p className="font-body text-[15px] leading-6 text-silver">
            {t.footer.directRegDesc}
          </p>
          <button
            type="button"
            onClick={() => {
              if (useModalForRegister && onOpenModal) {
                onOpenModal();
              } else {
                onNavigate('inscription');
              }
            }}
            className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap"
          >
            <span>{t.footer.registerBtn}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
