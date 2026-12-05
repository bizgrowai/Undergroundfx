import { useRef, useState, type FormEvent } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  type BudgetId,
  type ServiceId,
} from '../data/siteContent';
import { CustomSelect } from './CustomSelect';

interface QuoteSectionProps {
  service: ServiceId;
  onServiceChange: (value: ServiceId) => void;
  reference: string;
  onReferenceChange: (ref: string) => void;
}

export function QuoteSection({
  service,
  onServiceChange,
  reference,
  onReferenceChange,
}: QuoteSectionProps) {
  const [budget, setBudget] = useState<BudgetId>('not-sure');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const requestIdRef = useRef('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    if (!consent) {
      setError('Please confirm that we can contact you about your project.');
      return;
    }

    const formValues = Object.fromEntries(new FormData(event.currentTarget));
    if (!requestIdRef.current) {
      requestIdRef.current =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    }

    setError('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formValues,
          service,
          budget,
          consent,
          requestId: requestIdRef.current,
        }),
      });
      const payload = (await response.json()) as { reference?: unknown; error?: string };

      if (!response.ok) {
        throw new Error(payload.error || 'We couldn’t save your request. Please try again.');
      }
      if (typeof payload.reference !== 'string') {
        throw new Error('We couldn’t confirm the request. Please try again.');
      }

      onReferenceChange(payload.reference);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    onReferenceChange('');
    requestIdRef.current = '';
    setConsent(false);
    setError('');
  };

  return (
    <section className="quote-section" id="quote">
      <div className="quote-layout wrap">
        <div className="quote-intro">
          <p className="eyebrow">04 / START SOMETHING</p>
          <h2>
            GOT A TRACK?
            <br />
            GOT A VISION?
            <br />
            <span>LET’S TALK.</span>
          </h2>
          <p>
            Tell us what you’re working on.
            <br />
            We’ll start with your idea and build a quote around the project.
          </p>
          <div className="quote-note">
            <span className="note-line" />
            <span>
              CUSTOM PROJECTS.
              <br />
              YOUR SOUND. YOUR SCOPE.
            </span>
          </div>
        </div>

        <div className="quote-form-wrap">
          {reference ? (
            <div className="success-panel" role="status">
              <div className="success-icon">
                <Check size={28} aria-hidden="true" />
              </div>
              <p className="eyebrow">BRIEF RECEIVED</p>
              <h3>Your vision is in.</h3>
              <p>
                Your quote request has been saved. Keep your project reference below for your
                records.
              </p>
              <div className="reference">{reference}</div>
              <button
                type="button"
                className="button button-outline"
                onClick={handleReset}
              >
                Start another inquiry
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="form-heading">
                <h3>Request a quote</h3>
                <p>Let’s hear the idea.</p>
              </div>

              <div className="form-grid">
                <label>
                  Your name <span>*</span>
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="First and last name"
                  />
                </label>

                <label>
                  Email <span>*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                  />
                </label>

                <label className="full">
                  Artist / project name
                  <input
                    name="artist"
                    maxLength={120}
                    placeholder="What name do you create under?"
                  />
                </label>

                <div className="form-field">
                  <label id="service-label" htmlFor="service">
                    What are we creating? <span>*</span>
                  </label>
                  <CustomSelect
                    id="service"
                    name="service"
                    labelId="service-label"
                    value={service}
                    options={SERVICE_OPTIONS}
                    onChange={onServiceChange}
                  />
                </div>

                <div className="form-field">
                  <label id="budget-label" htmlFor="budget">
                    Budget range
                  </label>
                  <CustomSelect
                    id="budget"
                    name="budget"
                    labelId="budget-label"
                    value={budget}
                    options={BUDGET_OPTIONS}
                    onChange={setBudget}
                  />
                </div>

                <label className="full">
                  The vision <span>*</span>
                  <textarea
                    name="vision"
                    required
                    minLength={15}
                    maxLength={4000}
                    rows={4}
                    placeholder="Tell us about the track, the vibe, and what you want to create…"
                  />
                </label>

                <label className="full">
                  Track or reference link
                  <input
                    name="link"
                    type="url"
                    maxLength={1000}
                    placeholder="https://"
                  />
                </label>

                <label className="full">
                  Target release date
                  <input name="releaseDate" type="date" />
                </label>

                <label className="honey" aria-hidden="true">
                  Company website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <label className="consent">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={consent}
                  aria-label="I agree to be contacted about this project"
                  className="consent-box"
                  onClick={() => setConsent((prev) => !prev)}
                >
                  {consent && <Check size={14} aria-hidden="true" />}
                </button>
                <span>You can contact me about this project using the details above.</span>
              </label>

              <p className="form-privacy">
                Your information is used to review and respond to your inquiry.
              </p>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button className="button submit-button" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <LoaderCircle className="spin" size={18} aria-hidden="true" /> Sending your
                    brief…
                  </>
                ) : (
                  'Send my project brief'
                )}
              </button>

              <p className="form-bottom">Every project starts with a conversation.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
