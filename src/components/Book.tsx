import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The invitation is the view from the saddle. #book is also where every Book link leads while online booking is
 * off, so the id, #book-title and <BookingFallback> stay.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const b = business.status === 'ready' ? business.data : null;
  const first = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const next = useNextTime(b, first);
  return (
    <section id="book" className="come" aria-labelledby="book-title">
      {values['book.photo'] && <Photo className="come__photo" image={values['book.photo']} sizes="(min-width: 800px) max(100vw, 80rem), 240vw" />}
      <div className="come__words">
        <h2 id="book-title" className="come__title">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready ? (
          <>
            {next && b && first && (
              <p className="come__next">
                The next free {first.name} is on {formatDate(next.date, b.locale, { weekday: 'long', day: 'numeric', month: 'long' })} at {formatClockTime(next.slot.time, b.locale)}.
              </p>
            )}
            {values['book.intro'] && <p>{values['book.intro']}</p>}
            <a className="strap" href="#book" onClick={bookLink(onBook)}>
              Book a lesson
            </a>
            {__BOOKING_DEMO__ && b && <p className="come__small">{lastStep(b.policies.autoConfirm).text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
