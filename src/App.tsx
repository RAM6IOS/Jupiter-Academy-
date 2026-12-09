import { useEffect, useState } from 'react';
import {
  CATEGORY_IDS,
  findProgramIdByAnyTitle,
  getPrograms,
  loadSavedLanguage,
  saveLanguagePreference,
  type CategoryId,
  type ProgramId,
} from './data/academyData';
import { TRANSLATIONS, type Language } from './i18n/translations';
import { Header, type AppRoute } from './components/Header';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { RegistrationPage } from './pages/RegistrationPage';

interface RouteState {
  route: AppRoute;
  category: CategoryId;
  programId: ProgramId;
  preselectedProgramId: ProgramId | '';
}

function parseStateFromLocation(): { routeState: RouteState; urlLang?: Language } {
  const params = new URLSearchParams(window.location.search);
  const pageParam = params.get('page');
  const catParam = params.get('cat') as CategoryId | null;
  const progParam = params.get('program') || '';
  const langParam = params.get('lang');

  let route: AppRoute = 'home';
  if (pageParam === 'activites') route = 'categories';
  else if (pageParam === 'programme') route = 'program-detail';
  else if (pageParam === 'inscription') route = 'inscription';

  const category: CategoryId =
    catParam && CATEGORY_IDS.includes(catParam) ? catParam : 'langues';

  const matchedProgId = findProgramIdByAnyTitle(progParam);
  const programId: ProgramId = matchedProgId || 'francais';
  const preselectedProgramId: ProgramId | '' =
    route === 'inscription' ? matchedProgId : '';

  const urlLang: Language | undefined =
    langParam === 'ar' || langParam === 'fr' ? langParam : undefined;

  return {
    routeState: { route, category, programId, preselectedProgramId },
    urlLang,
  };
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const parsed = parseStateFromLocation();
    return parsed.urlLang ?? loadSavedLanguage();
  });

  const [state, setState] = useState<RouteState>(() => parseStateFromLocation().routeState);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProgramId, setModalProgramId] = useState<ProgramId | ''>('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = TRANSLATIONS[lang].documentTitle;
    saveLanguagePreference(lang);
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseStateFromLocation();
      setState(parsed.routeState);
      if (parsed.urlLang) {
        setLang(parsed.urlLang);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const syncUrl = (next: RouteState, nextLang: Language, hash?: string) => {
    const params = new URLSearchParams();
    if (nextLang === 'ar') {
      params.set('lang', 'ar');
    }
    if (next.route === 'categories') {
      params.set('page', 'activites');
      params.set('cat', next.category);
    } else if (next.route === 'program-detail') {
      params.set('page', 'programme');
      params.set('program', next.programId);
    } else if (next.route === 'inscription') {
      params.set('page', 'inscription');
      if (next.preselectedProgramId) {
        params.set('program', next.preselectedProgramId);
      }
    }
    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
    window.history.pushState(null, '', url);
  };

  const handleToggleLanguage = () => {
    const nextLang: Language = lang === 'fr' ? 'ar' : 'fr';
    setLang(nextLang);
    syncUrl(state, nextLang);
  };

  const handleNavigate = (
    route: AppRoute,
    options?: {
      category?: CategoryId;
      programId?: ProgramId;
      preselectedProgramId?: ProgramId | '';
      sectionId?: string;
    }
  ) => {
    const nextState: RouteState = {
      route,
      category: options?.category ?? state.category,
      programId: options?.programId ?? state.programId,
      preselectedProgramId: options?.preselectedProgramId ?? '',
    };
    setState(nextState);
    syncUrl(nextState, lang, options?.sectionId);

    if (options?.sectionId) {
      setTimeout(() => {
        const el = document.getElementById(options.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenModal = (programId: ProgramId | '' = '') => {
    setModalProgramId(programId);
    setModalOpen(true);
  };

  const programs = getPrograms(lang);
  const activeProgramObj =
    programs.find((p) => p.id === state.programId) || programs[0];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        currentRoute={state.route}
        onNavigate={handleNavigate}
        onOpenModal={() => handleOpenModal('')}
        currentProgramId={
          state.route === 'program-detail' ? activeProgramObj.id : undefined
        }
      />

      <main className="flex-1 flex flex-col">
        {state.route === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegistrationModal={(progId) => handleOpenModal(progId || '')}
          />
        )}

        {state.route === 'categories' && (
          <CategoriesPage
            lang={lang}
            selectedCategory={state.category}
            onSelectCategory={(category) => {
              const next = { ...state, category };
              setState(next);
              syncUrl(next, lang);
            }}
            onNavigate={handleNavigate}
          />
        )}

        {state.route === 'program-detail' && (
          <ProgramDetailPage
            lang={lang}
            selectedProgramId={state.programId}
            onSelectProgram={(programId) => {
              const next = { ...state, programId };
              setState(next);
              syncUrl(next, lang);
            }}
            onNavigate={handleNavigate}
          />
        )}

        {state.route === 'inscription' && (
          <RegistrationPage
            lang={lang}
            preselectedProgramId={state.preselectedProgramId}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={handleNavigate}
        onOpenModal={() => handleOpenModal('')}
        useModalForRegister={state.route === 'home'}
      />

      <RegistrationModal
        lang={lang}
        isOpen={modalOpen}
        preselectedProgramId={modalProgramId}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
