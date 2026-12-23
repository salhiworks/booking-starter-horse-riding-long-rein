import { useEffect, useRef, useState } from 'react';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/**
 * The header stands on the horizon of the first screen (site.css puts it there). When it reaches the top of the
 * window it stays, and the horizon has become the line under it. `stuck` is read from a mark just above it.
 */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { open, setOpen } = useHeader();
  const [stuck, setStuck] = useState(false);
  const mark = useRef<HTMLDivElement>(null);
  const logo = values['brand.logo'];
  const book = bookLink(onBook);

  useEffect(() => {
    const el = mark.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={mark} className="head-mark" aria-hidden="true" />
      <header className={`head${stuck ? ' is-stuck' : ''}${open ? ' is-open' : ''}`}>
        <a className={`head__name${values['brand.wordmark'].length > 14 ? ' is-long' : ''}`} href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
          {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
        </a>
        <nav className="head__nav" aria-label="Sections">
          <ul role="list">
            {NAV.filter((item) => item.header !== false).map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className="strap strap--small head__book"
          href="#book"
          onClick={(e) => {
            setOpen(false);
            book(e);
          }}
        >
          Book
        </a>
        <button type="button" className="head__menu" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="phone-menu" className="menu" aria-label="All sections" hidden={!open}>
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
