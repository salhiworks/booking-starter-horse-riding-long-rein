import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Why every lesson starts with your feet on the floor. One photograph, close enough to feel warm. */
export function Ground({ values, services, onBook }: { values: SiteValues; services: Resource<Service[]>; onBook: StartBooking }) {
  const service = services.status === 'ready' ? serviceFor(services.data, values['ground.service']) : null;
  return (
    <section id="ground" className="ground" aria-labelledby="ground-title">
      {values['ground.photo'] && <Photo className="ground__photo" image={values['ground.photo']} sizes="(min-width: 800px) max(100vw, 90rem), 190vw" />}
      <div className="ground__words">
        <h2 id="ground-title" className="big">
          <Emphasis text={values['ground.title']} />
        </h2>
        <p className="say">{values['ground.text']}</p>
        <p className="ground__more">
          {values['ground.more']}{' '}
          {service && (
            <a className="line-link" href="#book" onClick={bookLink(onBook, service.id)}>
              Book {service.name}
            </a>
          )}
        </p>
      </div>
    </section>
  );
}
