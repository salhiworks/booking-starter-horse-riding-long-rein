import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Photo } from './Photo';

/** Same query as in tokens.css and the preloads in index.html. */
const TALL = '(max-width: 799px), (max-aspect-ratio: 1/1)';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/**
 * The first screen: fog, a horizon, and a headline with depth. Each word is a shade nearer than the one before
 * it, the way things come out of fog. Above the line the promise, below it, on the grass, the practical part.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const title = values['hero.title'].replace(/\*/g, '');
  const words = title.split(/\s+/).filter(Boolean);
  const short = title.length <= 20 && words.length <= 4;
  const first = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <Photo
        className="hero__photo"
        image={values['hero.photo']!}
        sizes="135vw"
        priority
        small={{ key: '/photos/moor-tall-780.webp', media: TALL, sizes: '135vw' }}
      />
      <h1 id="hero-title" className={`hero__title${short ? '' : ' is-long'}`}>
        {words.map((word, i) => (
          <span key={i} style={{ '--i': i, '--near': `${Math.round((i / Math.max(1, words.length - 1)) * 100)}%` } as CSSProperties}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </h1>
      <div className="hero__ground">
        <div className="hero__act">
          <a className="strap" href="#book" onClick={bookLink(onBook, first?.id)}>
            {values['hero.cta']}
          </a>
          <p className="hero__facts">
            {first && (
              <>
                {durationSpoken(first.durationMinutes)}, {priceLabel(first, business?.locale ?? 'en-GB')}
              </>
            )}
          </p>
        </div>
        <p className="hero__intro">{values['hero.intro']}</p>
      </div>
    </section>
  );
}
