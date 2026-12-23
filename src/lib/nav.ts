/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#lesson', label: 'The lesson' },
  { href: '#ground', label: 'On the ground', header: false },
  { href: '#horses', label: 'The horses' },
  { href: '#services', label: 'Prices' },
  { href: '#weather', label: 'Weather', header: false },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Finding us' },
];
