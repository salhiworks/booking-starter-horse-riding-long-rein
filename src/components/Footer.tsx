import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';
import { Photo } from './Photo';

const YEAR = new Date().getFullYear();

/** The page ends where it began: the horizon, and one horse on it with nothing to do. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="foot">
      {values['footer.photo'] && <Photo className="foot__photo" image={values['footer.photo']} sizes="(min-width: 800px) 100vw, 230vw" />}
      <p className="foot__line">{values['footer.tagline']}</p>
      <nav aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#book" onClick={bookLink(onBook)}>
              Book a lesson
            </a>
          </li>
        </ul>
      </nav>
      <div className="foot__small">
        <p>
          © {YEAR} {name}
        </p>
        <a href="/admin/">Owner login</a>
        <Disclosure values={values} />
      </div>
    </footer>
  );
}
