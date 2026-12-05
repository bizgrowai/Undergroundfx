import { AudioLines, Clapperboard, Sparkles } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/siteContent';

function ProcessIcon({ name }: { name: ProcessStep['iconName'] }) {
  switch (name) {
    case 'audio-lines':
      return <AudioLines size={24} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={24} aria-hidden="true" />;
    case 'clapperboard':
      return <Clapperboard size={24} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  return (
    <section className="section wrap process-section" id="approach">
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 / THE APPROACH</p>
          <h2>
            YOU BRING THE TRACK.
            <br />
            <span className="muted-heading">WE BUILD THE WORLD.</span>
          </h2>
        </div>
        <p className="section-intro">
          A clear creative process.
          <br />
          Your voice at the center of it.
        </p>
      </div>

      <div className="process-grid">
        {PROCESS_STEPS.map((step) => (
          <article key={step.number}>
            <div className="process-top">
              <span>{step.number}</span>
              <ProcessIcon name={step.iconName} />
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
