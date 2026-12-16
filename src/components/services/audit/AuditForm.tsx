import { useRef, useState, type SyntheticEvent } from 'react';
import type { AuditFormCopy } from './copy';

interface AuditFormProps {
  copy: AuditFormCopy;
  pagePath: string;
  bookingUrl: string;
  emailFallback: string;
}

type AuditFormat = 'video' | 'appel';

interface FormErrors {
  siteUrl?: string;
  email?: string;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function isPlausibleUrl(raw: string): boolean {
  const normalized = normalizeUrl(raw);
  try {
    const parsed = new URL(normalized);
    return parsed.hostname.includes('.') && parsed.hostname.length >= 4;
  } catch {
    return false;
  }
}

export default function AuditForm({
  copy,
  pagePath,
  bookingUrl,
  emailFallback,
}: AuditFormProps) {
  const [siteUrl, setSiteUrl] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<AuditFormat>('appel');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!siteUrl.trim()) {
      next.siteUrl = copy.errorRequiredUrl;
    } else if (!isPlausibleUrl(siteUrl)) {
      next.siteUrl = copy.errorInvalidUrl;
    }

    if (!email.trim()) {
      next.email = copy.errorRequiredEmail;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = copy.errorInvalidEmail;
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    try {
      const response = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          besoin: 'audit-offert',
          siteUrl: normalizeUrl(siteUrl),
          email: email.trim(),
          format,
          source: {
            type: 'service-page',
            pagePath,
            serviceSlug: 'audit-offert',
          },
        }),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const resetForm = () => {
    setSiteUrl('');
    setEmail('');
    setErrors({});
    setStatus('idle');
  };

  // Bouton blanc du hero (même survol que SlideButton : le fond noir monte, le texte glisse).
  const slideLabel = (label: string) => (
    <span className="aud-form__slide">
      <span className="aud-form__slide-text">{label}</span>
      <span className="aud-form__slide-text aud-form__slide-text--hover" aria-hidden="true">
        {label}
      </span>
    </span>
  );

  if (status === 'success') {
    return (
      <div className="aud-form aud-form--success" role="status" aria-live="polite">
        <p className="aud-form__success-title">{copy.successTitle}</p>
        <p className="aud-form__success-text">
          {format === 'appel' ? copy.successTextCall : copy.successTextVideo}
        </p>
        <div className="aud-form__footer">
          <button type="button" onClick={resetForm} className="aud-form__reset">
            {copy.successReset}
          </button>
          {format === 'appel' && (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="aud-form__submit"
            >
              {slideLabel(copy.successBookingCta)}
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} id="audit-form" onSubmit={handleSubmit} noValidate className="aud-form">
      <div className={`aud-form__row${errors.siteUrl ? ' has-error' : ''}`}>
        <label htmlFor="audit-url" className="sr-only">
          {copy.urlLabel}
        </label>
        <input
          id="audit-url"
          name="siteUrl"
          type="text"
          inputMode="url"
          autoComplete="url"
          required
          placeholder={copy.urlPlaceholder}
          value={siteUrl}
          onChange={(e) => {
            setSiteUrl(e.target.value);
            if (errors.siteUrl) setErrors((prev) => ({ ...prev, siteUrl: undefined }));
          }}
          aria-invalid={Boolean(errors.siteUrl)}
          aria-describedby={errors.siteUrl ? 'audit-url-error' : undefined}
          className="aud-form__input"
        />
        {errors.siteUrl && (
          <p id="audit-url-error" className="aud-form__error" role="alert">
            {errors.siteUrl}
          </p>
        )}
      </div>

      <div className={`aud-form__row${errors.email ? ' has-error' : ''}`}>
        <label htmlFor="audit-email" className="sr-only">
          {copy.emailLabel}
        </label>
        <input
          id="audit-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={copy.emailPlaceholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'audit-email-error' : undefined}
          className="aud-form__input"
        />
        {errors.email && (
          <p id="audit-email-error" className="aud-form__error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <fieldset className="aud-form__row aud-form__choices">
        <legend className="sr-only">{copy.formatLabel}</legend>
        <label className={`aud-form__choice${format === 'appel' ? ' is-active' : ''}`}>
          <input
            type="radio"
            name="format"
            value="appel"
            checked={format === 'appel'}
            onChange={() => setFormat('appel')}
            className="sr-only"
          />
          {copy.formatCall}
        </label>
        <span className="aud-form__bar" aria-hidden="true"></span>
        <label className={`aud-form__choice${format === 'video' ? ' is-active' : ''}`}>
          <input
            type="radio"
            name="format"
            value="video"
            checked={format === 'video'}
            onChange={() => setFormat('video')}
            className="sr-only"
          />
          {copy.formatVideo}
        </label>
      </fieldset>

      {status === 'error' && (
        <p className="aud-form__error aud-form__error--global" role="alert">
          {copy.errorGeneric}{' '}
          <a href={`mailto:${emailFallback}`} className="underline">
            {emailFallback}
          </a>
        </p>
      )}

      <div className="aud-form__footer">
        <p className="aud-form__reassurance">
          {copy.reassurance.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <button type="submit" disabled={status === 'submitting'} className="aud-form__submit">
          {slideLabel(status === 'submitting' ? copy.submitting : copy.submit)}
          <svg className="aud-form__arrow" viewBox="0 0 16 14" fill="none" aria-hidden="true">
            <path d="M1.5 13V8.5a2 2 0 0 1 2-2h11M10.5 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </div>
    </form>
  );
}
