import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="faq-section wrap" id="faq">
      <div>
        <p className="eyebrow">03 / BEFORE WE CREATE</p>
        <h2>
          A FEW
          <br />
          <span className="muted-heading">GOOD QUESTIONS.</span>
        </h2>
        <p className="faq-side-copy">
          Got something different in mind?
          <br />
          Put it in your project brief.
        </p>
      </div>

      <div className="faq-list" data-orientation="vertical">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const buttonId = `faq-trigger-${index}`;
          const panelId = `faq-panel-${index}`;

          return (
            <div className="faq-item" key={item.question} data-state={isOpen ? 'open' : 'closed'}>
              <h3 className="flex">
                <button
                  type="button"
                  id={buttonId}
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                >
                  <span>{item.question}</span>
                  <ChevronDown aria-hidden="true" />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-answer"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
