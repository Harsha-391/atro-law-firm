import { useState, type FormEvent } from 'react';
import { inquirySchema, type InquiryField } from '../../lib/inquiry';

type Errors = Partial<Record<InquiryField, string>>;

const labelClass = 'text-body font-medium text-accent uppercase';
const inputClass =
  'mt-2 w-full border-b border-ink bg-transparent py-2 text-body-lg outline-none focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 aria-invalid:border-accent';

export default function InquiryForm({ practices }: { practices: string[] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const result = inquirySchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) next[issue.path[0] as InquiryField] ??= issue.message;
      setErrors(next);
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    // shortcut: front-end only, nothing is sent anywhere. Wire a `sendInquiry` Astro Action (Resend + Turnstile) before going live.
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="mt-8">
        <p className="font-serif text-title-sm font-light">Thank you. We’ve received your message.</p>
        <p className="mt-4 text-body">We’ll reply by email to arrange a first call.</p>
      </div>
    );
  }

  const field = (name: InquiryField) => ({
    id: `inquiry-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `inquiry-${name}-error` : undefined,
    className: inputClass,
  });
  const error = (name: InquiryField) =>
    errors[name] && (
      <p id={`inquiry-${name}-error`} className="mt-2 text-body text-accent">
        {errors[name]}
      </p>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="mt-8 flex flex-col gap-6">
      <div>
        <label htmlFor="inquiry-name" className={labelClass}>
          Name
        </label>
        <input {...field('name')} autoComplete="name" required />
        {error('name')}
      </div>
      <div>
        <label htmlFor="inquiry-email" className={labelClass}>
          Email
        </label>
        <input {...field('email')} type="email" autoComplete="email" required />
        {error('email')}
      </div>
      <div>
        <label htmlFor="inquiry-phone" className={labelClass}>
          Phone <span className="normal-case">(optional)</span>
        </label>
        <input {...field('phone')} type="tel" autoComplete="tel" />
        {error('phone')}
      </div>
      <div>
        <label htmlFor="inquiry-practice" className={labelClass}>
          Area of law <span className="normal-case">(optional)</span>
        </label>
        <select {...field('practice')} defaultValue="">
          <option value="">Not sure yet</option>
          {practices.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="inquiry-message" className={labelClass}>
          What happened?
        </label>
        <textarea {...field('message')} rows={5} required />
        {error('message')}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="inquiry-website">Website</label>
        <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="btn self-start">
        Send
      </button>
    </form>
  );
}
