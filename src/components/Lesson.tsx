import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/**
 * What the ground line turns into under each moment. Every drawing enters and leaves at y = 60, so with the plain
 * line on both sides (site.css) it is one unbroken line from the first photograph to the last.
 */
const LINE: Record<string, { w: number; d: ReactNode }> = {
  // a five-bar gate
  catch: { w: 190, d: <path d="M0 60H14V12M14 60V14H172V60H190M14 25H172M14 36H172M14 47H172M14 60H172M16 58 170 16" /> },
  // a body brush, bristles down
  brush: { w: 170, d: <path d="M0 60H20C20 34 40 26 85 26S150 34 150 60H170M20 60H150M28 60v13M39 60v13M50 60v13M61 60v13M72 60v13M83 60v13M94 60v13M105 60v13M116 60v13M127 60v13M138 60v13" /> },
  // the girth strap: buckle, tongue, holes
  tack: { w: 230, d: <><path d="M0 60H26M26 48H196C208 48 216 54 218 60 216 66 208 72 196 72H26ZM218 60H230M42 40V80H74V40ZM42 60H80" /><path d="M104 60h.01M124 60h.01M144 60h.01M164 60h.01M184 60h.01" strokeWidth="6" strokeLinecap="round" /></> },
  // four even beats
  walk: { w: 260, d: <path d="M0 60C16 60 16 50 32 50S48 60 65 60 81 50 97 50 113 60 130 60 146 50 162 50 178 60 195 60 211 50 227 50 243 60 260 60" /> },
  // two beats, with air between them
  trot: { w: 260, d: <path d="M0 60C10 14 55 14 65 60 75 14 120 14 130 60 140 14 185 14 195 60 205 14 250 14 260 60" /> },
  // the lead rope, coiled and hung up
  away: { w: 210, d: <path d="M0 60H48C78 60 84 6 104 6S128 78 104 78 82 12 105 12 134 72 106 72 88 18 108 18 136 60 160 60H210M96 6h16" /> },
};

const MOMENTS = ['catch', 'brush', 'tack', 'walk', 'trot', 'away'] as const;

/** The lesson, told along one line. It scrolls sideways by touch, trackpad, arrow keys or the two buttons. */
export function Lesson({ values }: { values: SiteValues }) {
  const track = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    el.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  /** To the next (or last) moment that is not yet at the left edge. */
  const go = (step: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const inset = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const stops = [...el.querySelectorAll<HTMLElement>('.moment')].map((m) => m.offsetLeft - inset);
    const here = el.scrollLeft;
    const to = step === 1 ? stops.find((x) => x > here + 12) : stops.reverse().find((x) => x < here - 12);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: to ?? (step === 1 ? el.scrollWidth : 0), behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section id="lesson" className="lesson" aria-labelledby="lesson-title">
      <div className="lesson__head">
        <h2 id="lesson-title" className="big">
          <Emphasis text={values['lesson.title']} />
        </h2>
        <p className="say">{values['lesson.intro']}</p>
        <div className="lesson__go">
          <button type="button" onClick={() => go(-1)} disabled={ends.start} aria-label="Back along the lesson">
            <svg viewBox="0 0 44 16" aria-hidden="true"><path d="M44 8H2M10 1 2 8l8 7" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} disabled={ends.end} aria-label="On along the lesson">
            <svg viewBox="0 0 44 16" aria-hidden="true"><path d="M0 8h42M34 1l8 7-8 7" /></svg>
          </button>
        </div>
      </div>
      <div className="lesson__track" ref={track} tabIndex={0} role="region" aria-label="The lesson, moment by moment">
        <ol role="list">
          {MOMENTS.map((id) => {
            const wide = id === 'brush' || id === 'trot';
            const photo = values[`lesson.${id}Photo` as 'lesson.catchPhoto'] as SiteImage | null;
            return (
              <li key={id} className={`moment moment--${id}`}>
                {photo && <Photo className="moment__photo" image={photo} sizes={wide ? '(min-width: 800px) 38vw, 88vw' : '(min-width: 800px) 29vw, 76vw'} />}
                <span className="moment__line" aria-hidden="true">
                  <svg viewBox={`0 0 ${LINE[id].w} 84`} width={LINE[id].w} height="84">{LINE[id].d}</svg>
                </span>
                <h3>{values[`lesson.${id}` as 'lesson.catch']}</h3>
                <p>{values[`lesson.${id}Text` as 'lesson.catchText']}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
