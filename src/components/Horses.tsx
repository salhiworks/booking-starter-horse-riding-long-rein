import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { useMedia } from '../lib/useMedia';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** The photograph the stick is measured on: 0.2448 % of its height is one centimetre, the hooves stand at 11.1 % (site.css). */
const MEASURED = '/photos/horses-1800.webp';
const [MIN, MAX, START] = [110, 200, 168];

/** Hands and inches ("16.1" = 16 hands 1 inch) to centimetres; null when it isn't a height. */
function handsToCm(text: string): number | null {
  const m = /^\s*(\d{1,2})(?:[.,]([0-3]))?\s*$/.exec(text);
  return m ? (Number(m[1]) * 4 + Number(m[2] ?? 0)) * 2.54 : null;
}
const feet = (cm: number) => {
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)} ft ${inches % 12}`;
};
/** Where a horse's back comes to on a person, from ordinary body proportions. */
function reach(back: number, you: number): string {
  const r = back / you;
  if (r > 1.05) return 'over your head';
  if (r > 0.975) return 'as tall as you are';
  if (r > 0.915) return 'up to your eyes';
  if (r > 0.86) return 'up to your chin';
  if (r > 0.79) return 'up to your shoulder';
  if (r > 0.69) return 'up to your chest';
  if (r > 0.585) return 'up to your waist';
  if (r > 0.45) return 'up to your hip';
  return 'up to your thigh';
}

/** Three horses to one scale, and a measuring stick the visitor slides to their own height. A real range input. */
export function Horses({ values }: { values: SiteValues }) {
  const [you, setYou] = useState(START);
  const photo = values['horses.photo'];
  const measured = photo?.src === MEASURED;
  const pans = useMedia('(max-width: 599px)'); // phones look at the horses one at a time
  const flat = useMedia('(max-width: 799px)') || !measured; // the stick lies under the picture instead of standing in it
  const horses = [
    { id: 'one', name: values['horses.one'], hands: values['horses.oneHands'], text: values['horses.oneText'] },
    { id: 'two', name: values['horses.two'], hands: values['horses.twoHands'], text: values['horses.twoText'] },
    { id: 'three', name: values['horses.three'], hands: values['horses.threeHands'], text: values['horses.threeText'] },
  ];
  return (
    <section id="horses" className="horses" aria-labelledby="horses-title" style={{ '--you': you } as CSSProperties}>
      <div className="horses__head">
        <h2 id="horses-title" className="big">
          <Emphasis text={values['horses.title']} />
        </h2>
        <div>
          <p className="say">{values['horses.intro']}</p>
          <p className="say">{values['horses.note']}</p>
        </div>
      </div>
      <div className={`stage${flat ? ' is-flat' : ''}`}>
        <div className="stage__pan" tabIndex={pans ? 0 : undefined} role="region" aria-label="The three horses">
          <div className="stage__in">
            <ul className="stage__names" role="list">
              {horses.map((h) => {
                const cm = handsToCm(h.hands);
                return (
                  <li key={h.id}>
                    <h3>{h.name}</h3>
                    <p className="stage__reach">
                      {h.hands} hands{cm && <>, {reach(cm, you)}</>}.
                    </p>
                    <p>{h.text}</p>
                  </li>
                );
              })}
            </ul>
            <div className="stage__pic">
              {photo && <Photo className="stage__photo" image={photo} sizes="(min-width: 800px) 100vw, 1000px" />}
              {measured && <span className="stage__level" aria-hidden="true" />}
            </div>
          </div>
        </div>
        <div className="stick">
          <p className="stick__you" aria-hidden="true">
            You, {feet(you)}
          </p>
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={you}
            aria-label="Your height"
            aria-valuetext={`${feet(you).replace('ft', 'foot')}, ${you} centimetres`}
            onChange={(e) => setYou(Number(e.target.value))}
          />
        </div>
      </div>
    </section>
  );
}
