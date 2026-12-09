import { useEffect, useState, type FormEvent } from 'react';
import { CalendarPlus, Mail, CheckCircle2, Trash2 } from 'lucide-react';
import {
  REGISTRATIONS_STORAGE_KEY,
  getPrograms,
  loadSavedRegistrations,
  saveRegistrationRecord,
  type ProgramId,
  type RegistrationRecord,
} from '../data/academyData';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface RegistrationPageProps {
  lang: Language;
  preselectedProgramId: ProgramId | '';
}

export function RegistrationPage({ lang, preselectedProgramId }: RegistrationPageProps) {
  const t = TRANSLATIONS[lang];
  const programs = getPrograms(lang);

  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [programId, setProgramId] = useState<ProgramId | ''>(preselectedProgramId);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRecord, setConfirmedRecord] = useState<RegistrationRecord | null>(null);
  const [savedList, setSavedList] = useState<RegistrationRecord[]>(() =>
    loadSavedRegistrations()
  );

  useEffect(() => {
    if (preselectedProgramId) {
      setProgramId(preselectedProgramId);
    }
  }, [preselectedProgramId]);

  const selectedProgram = programs.find((p) => p.id === programId);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedParent = parentName.trim();
    const trimmedChild = childName.trim();
    const trimmedPhone = phone.trim();
    const parsedAge = Number(childAge);

    if (!trimmedParent || !trimmedChild || !trimmedPhone || !programId || !selectedProgram) {
      setErrorMsg(t.registration.errRequired);
      return;
    }

    if (Number.isNaN(parsedAge) || parsedAge < 3 || parsedAge > 18) {
      setErrorMsg(t.registration.errAge);
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg(t.registration.errPhone);
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(t.registration.errEmail);
      return;
    }

    const record = saveRegistrationRecord({
      parentName: trimmedParent,
      childName: trimmedChild,
      childAge: parsedAge,
      phone: trimmedPhone,
      email: email.trim(),
      programId,
      program: selectedProgram.fullTitle,
      message: message.trim(),
    });

    setConfirmedRecord(record);
    setSavedList(loadSavedRegistrations());
  };

  const handleDeleteRecord = (id: string) => {
    const updated = savedList.filter((item) => item.id !== id);
    setSavedList(updated);
    try {
      window.localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage error
    }
  };

  return (
    <section className="py-8 lg:py-16 bg-surface-container flex-1">
      <div className="max-w-5xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Context & Parent Reassurance */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-[12px] font-semibold mb-3">
              <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.registration.badge}</span>
            </span>
            <h1 className="font-display text-[32px] leading-[38px] lg:text-[36px] lg:leading-[44px] font-bold text-on-surface text-balance">
              {t.registration.title}
            </h1>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mt-2 text-pretty">
              {t.registration.subtitle}
            </p>
          </div>

          <div className="bg-surface rounded-[16px] border border-outline-variant p-6 flex flex-col gap-4">
            <h2 className="font-title text-[16px] font-bold text-on-surface">
              {t.registration.nextStepsTitle}
            </h2>
            <ul className="flex flex-col gap-3 font-body text-[15px] leading-[24px] text-on-surface-variant">
              {t.registration.nextSteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-secondary-container text-on-secondary-container font-mono text-[12px] font-bold shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {savedList.length > 0 && (
            <div className="bg-surface rounded-[16px] border border-outline-variant p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-[16px] font-bold text-on-surface">
                  {t.registration.savedRequestsTitle(savedList.length)}
                </h2>
              </div>
              <ul className="flex flex-col gap-2.5">
                {savedList.slice(0, 4).map((item) => {
                  const localizedProgram =
                    (item.programId &&
                      programs.find((p) => p.id === item.programId)?.fullTitle) ||
                    item.program;
                  return (
                    <li
                      key={item.id}
                      className="p-3 rounded-[10px] bg-surface-container-low border border-outline-variant flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p
                          dir="ltr"
                          className="font-mono text-[12px] font-medium text-cat-soutien tabular-nums text-start"
                        >
                          {item.id}
                        </p>
                        <p className="font-title text-[14px] font-bold text-on-surface truncate">
                          {item.childName} · {t.registration.yearsOld(item.childAge)}
                        </p>
                        <p className="font-body text-[13px] text-on-surface-variant truncate">
                          {localizedProgram}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteRecord(item.id)}
                        aria-label={t.registration.deleteRequestAria(item.id)}
                        className="p-1.5 rounded-md text-on-surface-variant hover:text-error hover:bg-error/10 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Right: Registration Form */}
        <div className="lg:col-span-7 bg-surface rounded-[24px] border border-outline-variant p-6 lg:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[14px] font-semibold text-on-surface">
                  {t.registration.parentNameLabel}
                </span>
                <input
                  required
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder={t.registration.parentNamePlaceholder}
                  className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[14px] font-semibold text-on-surface">
                  {t.registration.childNameLabel}
                </span>
                <input
                  required
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder={t.registration.childNamePlaceholder}
                  className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[14px] font-semibold text-on-surface">
                  {t.registration.childAgeLabel}
                </span>
                <input
                  required
                  type="number"
                  min={3}
                  max={18}
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  placeholder={t.registration.childAgePlaceholder}
                  className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[14px] font-semibold text-on-surface">
                  {t.registration.phoneLabel}
                </span>
                <input
                  required
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.registration.phonePlaceholder}
                  className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface text-start placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                {t.registration.emailLabel}
              </span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 absolute start-3 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.registration.emailPlaceholder}
                  inputMode="email"
                  className="w-full rounded-[10px] border border-outline-variant bg-surface ps-10 pe-4 py-2.5 text-[15px] text-on-surface text-start placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                {t.registration.programLabel}
              </span>
              <select
                required
                value={programId}
                onChange={(e) => setProgramId(e.target.value as ProgramId | '')}
                className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
              >
                <option value="">{t.registration.programPlaceholder}</option>
                {programs.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.fullTitle}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                {t.registration.messageLabel}
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.registration.messagePlaceholder}
                className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
              />
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-[10px] bg-error/10 border border-error/30 text-error font-label text-[14px] font-semibold"
              >
                {errorMsg}
              </div>
            )}

            {confirmedRecord && (
              <div
                role="status"
                className="p-4 rounded-[16px] bg-cat-soutien-bg border border-cat-soutien/30 flex flex-col gap-1"
              >
                <div className="flex items-center gap-2 font-title text-[16px] font-bold text-cat-soutien">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.registration.confirmedTitle(confirmedRecord.id)}</span>
                </div>
                <p className="font-body text-[15px] leading-[24px] text-on-surface">
                  {t.registration.confirmedBody(
                    confirmedRecord.parentName,
                    confirmedRecord.childName,
                    confirmedRecord.childAge,
                    (confirmedRecord.programId &&
                      programs.find((p) => p.id === confirmedRecord.programId)?.fullTitle) ||
                      confirmedRecord.program,
                    confirmedRecord.phone
                  )}
                </p>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-outline-variant">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 whitespace-nowrap"
              >
                <span>{t.registration.submitPageBtn}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
