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

  if (status === 'success') {
    return (
      <div className="audit-form audit-form--success" role="status" aria-live="polite">
        <p className="audit-form__mono">OK · 24H</p>
        <h2 className="audit-form__success-title">{copy.successTitle}</h2>
        <p className="audit-form__success-text">
          {format === 'appel' ? copy.successTextCall : copy.successTextVideo}
        </p>
        <div className="audit-form__success-actions">
          {format === 'appel' && (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="audit-form__submit"
            >
              {copy.successBookingCta}
            </a>
          )}
          <button type="button" onClick={resetForm} className="audit-form__reset">
            {copy.successReset}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      id="audit-form"
      onSubmit={handleSubmit}
      noValidate
      className="audit-form"
    >
      <div className={`audit-form__row${errors.siteUrl ? ' has-error' : ''}`}>
        <label htmlFor="audit-url" className="audit-form__label">
          {copy.urlLabel}
          <span aria-hidden="true">*</span>
        </label>
        <input
          id="audit-url"
          name="siteUrl"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder={copy.urlPlaceholder}
          value={siteUrl}
          onChange={(e) => {
            setSiteUrl(e.target.value);
            if (errors.siteUrl) setErrors((prev) => ({ ...prev, siteUrl: undefined }));
          }}
          aria-invalid={Boolean(errors.siteUrl)}
          aria-describedby={errors.siteUrl ? 'audit-url-error' : undefined}
          className="audit-form__input"
        />
        {errors.siteUrl && (
          <p id="audit-url-error" className="audit-form__error" role="alert">
            {errors.siteUrl}
          </p>
        )}
      </div>

      <div className={`audit-form__row${errors.email ? ' has-error' : ''}`}>
        <label htmlFor="audit-email" className="audit-form__label">
          {copy.emailLabel}
          <span aria-hidden="true">*</span>
        </label>
        <input
          id="audit-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'audit-email-error' : undefined}
          className="audit-form__input"
        />
        {errors.email && (
          <p id="audit-email-error" className="audit-form__error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <fieldset className="audit-form__row">
        <legend className="audit-form__label">{copy.formatLabel}</legend>
        <div className="audit-form__choices" role="radiogroup">
          <label className={`audit-form__choice${format === 'appel' ? ' is-active' : ''}`}>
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
          <label className={`audit-form__choice${format === 'video' ? ' is-active' : ''}`}>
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
        </div>
      </fieldset>

      {status === 'error' && (
        <p className="audit-form__error" role="alert">
          {copy.errorGeneric}{' '}
          <a href={`mailto:${emailFallback}`} className="underline">
            {emailFallback}
          </a>
        </p>
      )}

      <div className="audit-form__footer">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="audit-form__submit"
        >
          {status === 'submitting' ? copy.submitting : copy.submit}
        </button>
        <p className="audit-form__reassurance">{copy.reassurance}</p>
      </div>
    </form>
  );
}
