/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no choice of horse or instructor, no group rides).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the yard',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the yard',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the yard',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the time at the yard',
  /** One booking, singular and plural, and with its article. */
  booking: 'lesson',
  bookings: 'lessons',
  aBooking: 'a lesson',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Lesson', title: 'Choose your lesson' },
    time: { label: 'Day and time', title: 'Choose a day and time' },
    details: { label: 'About you', title: 'Who’s coming?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'For one rider. Paid at the yard, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before the lesson',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers, a child's details). */
  nameHint: 'Booking for a child? Put your own name here.',
  phoneHint: 'We ring if ice or wind stops the lesson.',
  notesLabel: 'What should we know about your riding?',
  notesHint: 'Never ridden, not for years, a bit nervous: all useful. Please leave out health and card details.',

  /** Buttons. */
  confirmButton: 'Confirm my lesson',
  requestButton: 'Send my request',
  againButton: 'Book another lesson',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the yard reads your request',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the yard',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const bring = /ground/i.test(serviceName)
    ? 'Come in boots you don’t mind getting muddy.'
    : 'Come in boots with a small heel and trousers you can bend in. The hat is ours.';
  return pending ? `We’ll pick the horse and confirm by email. ${bring}` : bring;
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'start', label: 'To start', test: /first|ground|start|begin|taster/i },
  { id: 'on', label: 'To carry on', test: /./ },
];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'side',
  picker: 'rows',
};
