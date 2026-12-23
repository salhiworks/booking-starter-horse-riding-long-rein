import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** Finding the yard: the lane, then the same line again with the places to turn marked on it. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {values['visit.photo'] && <Photo className="visit__photo" image={values['visit.photo']} sizes="(min-width: 800px) 68vw, 100vw" />}
      <h2 id="visit-title" className="big visit__title">
        <Emphasis text={values['visit.title']} />
      </h2>
      <div className="visit__facts">
        <Contact business={business} />
        <div className="visit__hours">
          <OpenStatus opening={opening} />
          <Hours business={business} opening={opening} onRetry={onRetry} />
        </div>
      </div>
      <div className="way">
        {values['visit.note'] && <p className="say way__note">{values['visit.note']}</p>}
        <ol role="list">
          {values['visit.way'].map((w, i) => (
            <li key={i}>
              <strong>{w.place}</strong>
              {w.note && <span>{w.note}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
