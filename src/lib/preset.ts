import type { Preset } from '@profitstudio/booking-engine';

/**
 * Hollin Moor's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in pence.
 *
 * WHAT A BOOKING IS HERE: one private lesson for ONE rider with ONE instructor, on the yard's one calendar.
 * The yard chooses the horse, so the page never offers a choice of horse. Every booking is a request: somebody
 * reads it, thinks about which horse, and confirms by email (autoConfirm off). The buffer is the time to put
 * one horse away and fetch the next.
 *
 * The engine cannot limit a lesson to certain riders. Limits for height, weight and age are said on the page as
 * "ask us", never as numbers this site cannot check.
 */
export const sitePreset = {
  id: 'horse-riding',
  label: 'Horse Riding Lessons',
  terminology: { customer: 'rider', customers: 'riders', booking: 'lesson', bookings: 'lessons' },
  previewBusiness: {
    name: 'Sample Riding School',
    currency: 'GBP',
    locale: 'en-GB',
    contact: { email: 'hello@example.com', phone: '01632 960 147', address: '100 Example Lane' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440, // a day, to think about the horse and look at the weather
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: true, // fog and ice: the yard has to be able to ring
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Closed on Mondays: the horses have the day off.
  workingHours: [
    { weekday: 2, start: '09:00', end: '17:00' },
    { weekday: 3, start: '09:00', end: '17:00' },
    { weekday: 4, start: '09:00', end: '17:00' },
    { weekday: 5, start: '09:00', end: '17:00' },
    { weekday: 6, start: '08:30', end: '16:00' },
    { weekday: 7, start: '10:00', end: '15:00' },
  ],
  services: [
    {
      name: 'First Lesson',
      description: 'Catch, brush, tack up, then ride with somebody at the horse’s head until you say otherwise. Good for: a first time, or a first time in years',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 5200,
      priceFrom: false,
    },
    {
      name: 'On the Ground',
      description: 'Leading, stopping, turning and standing still together. You stay off the horse. Good for: anyone who isn’t sure about getting on yet',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 3800,
      priceFrom: false,
    },
    {
      name: 'Child’s First Ride',
      description: 'A brush, a sit and a led walk on the smallest of the three, with their adult at the rail. Good for: an older child who asked for it',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 3200,
      priceFrom: false,
    },
    {
      name: 'Private Lesson',
      description: 'Pick up where you left off. One thing to work on, chosen before you mount. Good for: riders who have been here before',
      durationMinutes: 45,
      bufferAfterMinutes: 30,
      priceCents: 4800,
      priceFrom: false,
    },
    {
      name: 'Private Hour',
      description: 'The same lesson with a longer warm-up and a longer walk back at the end. Good for: anyone who hates being hurried',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 6000,
      priceFrom: false,
    },
    {
      name: 'Moor Walk-Out',
      description: 'Out of the top gate and along the edge of the moor at a walk, one rider and one instructor. Good for: riders we’ve already met',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 7800,
      priceFrom: false,
    },
  ],
} satisfies Preset;
