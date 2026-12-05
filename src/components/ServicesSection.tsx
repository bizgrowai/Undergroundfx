import { AudioLines, Check, Clapperboard, Sparkles } from 'lucide-react';
import { SERVICES, type ServiceId, type ServiceItem } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'clapperboard':
      return <Clapperboard size={21} strokeWidth={1.5} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={21} strokeWidth={1.5} aria-hidden="true" />;
    case 'audio-lines':
      return <AudioLines size={21} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section className="section wrap" id="services">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / WHAT WE DO</p>
          <h2>
            BIG IDEAS.
            <br />
            <span className="muted-heading">LOUD VISUALS.</span>
          </h2>
        </div>
        <p className="section-intro">
          Your sound has its own identity.
          <br />
          Your visuals should too. We turn your ideas into cinematic worlds, frame by frame.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map((service) => (
          <article className="service-card" key={service.id}>
            <div className="service-image">
              <img
                src={service.image}
                alt={service.alt}
                loading="lazy"
                width={1448}
                height={1086}
                referrerPolicy="no-referrer"
              />
              <span className="service-number">{service.number}</span>
              <span className="service-icon">
                <ServiceIcon name={service.iconName} />
              </span>
            </div>

            <div className="service-body">
              <p className="micro-label">{service.tag}</p>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="service-action"
                onClick={() => onSelectService(service.id)}
              >
                {service.action}
                <span className="action-plus" aria-hidden="true">
                  +
                </span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <p className="image-credit">Original AI concept imagery. A glimpse of what’s possible.</p>
    </section>
  );
}
