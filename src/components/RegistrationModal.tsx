import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import {
  getPrograms,
  saveRegistrationRecord,
  type ProgramId,
  type RegistrationRecord,
} from '../data/academyData';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface RegistrationModalProps {
  lang: Language;
  isOpen: boolean;
  preselectedProgramId: ProgramId | '';
  onClose: () => void;
  onSubmitted?: (record: RegistrationRecord) => void;
}

export function RegistrationModal({
  lang,
  isOpen,
  preselectedProgramId,
  onClose,
  onSubmitted,
}: RegistrationModalProps) {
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
  const [submittedRecord, setSubmittedRecord] = useState<RegistrationRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setProgramId(preselectedProgramId || '');
      setErrorMsg(null);
      setSubmittedRecord(null);
    }
  }, [isOpen, preselectedProgramId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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

    setSubmittedRecord(record);
    onSubmitted?.(record);
  };

  const handleResetAndClose = () => {
    setParentName('');
    setChildName('');
    setChildAge('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmittedRecord(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-reg-title"
      aria-describedby="modal-reg-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-navy/70 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-[24px] bg-surface text-on-surface border border-outline-variant shadow-xl">
        <header className="flex items-start justify-between p-6 border-b border-outline-variant gap-4">
          <div>
            <h2
              id="modal-reg-title"
              className="font-headline text-[24px] leading-8 font-semibold text-on-surface"
            >
              {t.registration.title}
            </h2>
            <p id="modal-reg-desc" className="font-body text-[15px] leading-6 text-on-surface-variant">
              {t.registration.modalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.registration.closeBtn}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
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
                className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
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
                className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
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
                className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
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
                className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface text-start focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              {t.registration.emailLabel}
            </span>
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.registration.emailPlaceholder}
              className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface text-start focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
            />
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
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.registration.modalMessagePlaceholder}
              className="w-full rounded-[10px] border border-outline-variant bg-surface px-4 py-2.5 text-[15px] text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-container"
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

          {submittedRecord && (
            <div
              role="status"
              className="p-4 rounded-[16px] bg-cat-soutien-bg border border-cat-soutien/30 text-on-surface flex flex-col gap-1"
            >
              <div className="flex items-center gap-2 font-title text-[16px] font-bold text-cat-soutien">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.registration.confirmedTitle(submittedRecord.id)}</span>
              </div>
              <p className="font-body text-[15px] text-on-surface">
                {t.registration.confirmedBody(
                  submittedRecord.parentName,
                  submittedRecord.childName,
                  submittedRecord.childAge,
                  submittedRecord.program,
                  submittedRecord.phone
                )}
              </p>
            </div>
          )}

          <footer className="flex items-center justify-end gap-2 pt-4 border-t border-outline-variant">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-6 py-2.5 rounded-[10px] border border-outline-variant bg-surface text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container transition-colors"
            >
              {t.registration.closeBtn}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-[10px] bg-secondary text-on-secondary font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150"
            >
              {t.registration.submitModalBtn}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
