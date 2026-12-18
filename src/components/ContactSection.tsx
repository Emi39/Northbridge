import {Check, CheckCircle2, Copy, Send} from 'lucide-react';
import {type FormEvent, useEffect, useState} from 'react';
import {
  BUDGET_RANGE_OPTIONS,
  PROJECT_TYPE_OPTIONS,
  SITE_CONFIG,
} from '../data/siteConfig';
import type {
  BudgetRangeOption,
  InquiryFormErrors,
  InquiryFormValues,
  ProjectTypeOption,
} from '../types/portfolio';
import {hasValidationErrors, validateInquiryForm} from '../utils/portfolioLogic';

interface ContactSectionProps {
  selectedProjectType: ProjectTypeOption;
  selectionRevision: number;
  onProjectTypeChange: (value: ProjectTypeOption) => void;
}

export function ContactSection({
  selectedProjectType,
  selectionRevision,
  onProjectTypeChange,
}: ContactSectionProps) {
  const [formValues, setFormValues] = useState<InquiryFormValues>({
    name: '',
    email: '',
    projectType: selectedProjectType,
    budget: '$3,000 – $6,000',
    details: '',
  });
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedData, setSubmittedData] = useState<InquiryFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      projectType: selectedProjectType,
    }));
    if (selectionRevision > 0) {
      setSubmittedData(null);
      setErrors((prev) => ({...prev, projectType: undefined}));
    }
  }, [selectedProjectType, selectionRevision]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(formValues);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      ...formValues,
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      details: formValues.details.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormValues({
      name: '',
      email: '',
      projectType: selectedProjectType,
      budget: '$3,000 – $6,000',
      details: '',
    });
    setErrors({});
  };

  const handleFieldChange = <K extends keyof InquiryFormValues>(
    field: K,
    value: InquiryFormValues[K]
  ) => {
    setFormValues((prev) => ({...prev, [field]: value}));
    if (field === 'projectType') {
      onProjectTypeChange(value as ProjectTypeOption);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[field];
        return next;
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Tell me about your next project.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Share a short overview of your goals, current site, and ideal launch
              window. I personally read every inquiry and reply with clear next
              steps—no sales pitch decks.
            </p>

            <dl className="mt-10 space-y-5 border-t border-zinc-200 pt-7 text-sm dark:border-zinc-800">
              <div>
                <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Direct email
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-emerald-500 dark:text-zinc-50 dark:decoration-zinc-700 dark:hover:decoration-emerald-400"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Availability &amp; response
                </dt>
                <dd className="mt-1 text-zinc-800 dark:text-zinc-200">
                  {SITE_CONFIG.availability} · {SITE_CONFIG.responseWindow}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Location
                </dt>
                <dd className="mt-1 text-zinc-800 dark:text-zinc-200">
                  {SITE_CONFIG.location} · {SITE_CONFIG.timezone}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111113] sm:p-8">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    Inquiry received, {submittedData.name.split(' ')[0]}.
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Thank you for reaching out. I’ve logged your request and will
                    follow up at{' '}
                    <span className="font-medium text-zinc-900 dark:text-zinc-200">
                      {submittedData.email}
                    </span>{' '}
                    within one business day.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-zinc-200 py-5 text-sm dark:border-zinc-800 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                        Project type
                      </dt>
                      <dd className="mt-1 font-medium text-zinc-950 dark:text-zinc-100">
                        {submittedData.projectType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                        Estimated budget
                      </dt>
                      <dd className="mt-1 font-mono tabular-nums font-medium text-zinc-950 dark:text-zinc-100">
                        {submittedData.budget}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-5 text-xs text-zinc-500 dark:text-zinc-400">
                    Need to add extra links or files? Reply directly or email{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-zinc-800 underline underline-offset-4 dark:text-zinc-200"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    .
                  </p>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex min-h-10 items-center justify-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-zinc-900 dark:text-zinc-200"
                      >
                        Name
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jordan Patel"
                        value={formValues.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                        className={`mt-2 block min-h-11 w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 dark:bg-[#0A0A0B] dark:text-zinc-50 dark:placeholder:text-zinc-500 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-500/30'
                            : 'border-zinc-300 focus:border-emerald-600 focus:ring-emerald-500/20 dark:border-zinc-700 dark:focus:border-emerald-500'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="inquiry-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-zinc-900 dark:text-zinc-200"
                      >
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="jordan@company.com"
                        value={formValues.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                        className={`mt-2 block min-h-11 w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 dark:bg-[#0A0A0B] dark:text-zinc-50 dark:placeholder:text-zinc-500 ${
                          errors.email
                            ? 'border-red-500 focus:ring-red-500/30'
                            : 'border-zinc-300 focus:border-emerald-600 focus:ring-emerald-500/20 dark:border-zinc-700 dark:focus:border-emerald-500'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="inquiry-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-project-type"
                      className="block text-sm font-medium text-zinc-900 dark:text-zinc-200"
                    >
                      Project Type
                    </label>
                    <select
                      id="inquiry-project-type"
                      name="projectType"
                      value={formValues.projectType}
                      onChange={(e) =>
                        handleFieldChange(
                          'projectType',
                          e.target.value as ProjectTypeOption
                        )
                      }
                      className="mt-2 block min-h-11 w-full rounded-lg border border-zinc-300 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-zinc-50 dark:focus:border-emerald-500"
                    >
                      {PROJECT_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <fieldset>
                    <legend className="block text-sm font-medium text-zinc-900 dark:text-zinc-200">
                      Budget Range
                    </legend>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {BUDGET_RANGE_OPTIONS.map((option: BudgetRangeOption) => {
                        const isActive = formValues.budget === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => handleFieldChange('budget', option)}
                            aria-pressed={isActive}
                            className={`flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border px-3 py-2 font-mono tabular-nums text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                              isActive
                                ? 'border-emerald-600 bg-emerald-600/10 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300'
                                : 'border-zinc-300 bg-[#FAFAFA] text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-zinc-300 dark:hover:border-zinc-600'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="inquiry-details"
                      className="block text-sm font-medium text-zinc-900 dark:text-zinc-200"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="inquiry-details"
                      name="details"
                      rows={5}
                      placeholder="What are you building, what problem should it solve, and when would you like to launch?"
                      value={formValues.details}
                      onChange={(e) => handleFieldChange('details', e.target.value)}
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={errors.details ? 'inquiry-details-error' : undefined}
                      className={`mt-2 block w-full resize-y rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 dark:bg-[#0A0A0B] dark:text-zinc-50 dark:placeholder:text-zinc-500 ${
                        errors.details
                          ? 'border-red-500 focus:ring-red-500/30'
                          : 'border-zinc-300 focus:border-emerald-600 focus:ring-emerald-500/20 dark:border-zinc-700 dark:focus:border-emerald-500'
                      }`}
                    />
                    {errors.details && (
                      <p
                        id="inquiry-details-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      No obligation—just an honest estimate and recommended timeline.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                    >
                      Send Project Inquiry
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
