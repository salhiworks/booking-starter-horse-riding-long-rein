import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationSpoken, groups, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** Lessons and prices, set like the back page of a small book: two columns, leaders, no boxes. All from the engine. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-GB';
  return (
    <section id="services" className="prices" aria-labelledby="services-title">
      <div className="prices__head">
        <h2 id="services-title" className="big">
          <Emphasis text={values['services.title']} />
        </h2>
        <p className="say">{values['services.intro']}</p>
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load the lessons just now.</p>
        </Notice>
      )}
      {services.status === 'ready' && (
        <div className="prices__cols">
          {groups(services.data).map((g) => (
            <div key={g.id} className="prices__col">
              {g.label && <h3>{g.label}</h3>}
              <ul role="list">
                {g.services.map((s) => {
                  const d = splitDescription(s.description);
                  return (
                    <li key={s.id} className="price">
                      <h4>{s.name}</h4>
                      <span className="price__dots" aria-hidden="true" />
                      <span className="price__is">{priceLabel(s, locale)}</span>
                      <p className="price__what">
                        {durationSpoken(s.durationMinutes)}. {d.lead}
                        {d.goodFor && <em> For {d.goodFor[0].toLowerCase() + d.goodFor.slice(1)}.</em>}
                      </p>
                      <a className="line-link price__book" href="#book" onClick={bookLink(onBook, s.id)}>
                        Book<span className="sr-only"> {s.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
