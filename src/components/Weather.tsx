import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** What the weather does to a lesson, and what to wear: said on the stable wall, above the things themselves. */
export function Weather({ values }: { values: SiteValues }) {
  const wear = (['coat', 'hat', 'gloves'] as const).map((id) => ({ id, text: values[`wear.${id}`] })).filter((w) => w.text);
  return (
    <section id="weather" className="weather" aria-labelledby="weather-title">
      <div className="weather__words">
        <h2 id="weather-title" className="big">
          <Emphasis text={values['weather.title']} />
        </h2>
        <dl className="sky">
          {values['weather.items'].map((w, i) => (
            <div key={i}>
              <dt>{w.when}:</dt> <dd>{w.then}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="wall">
        {values['weather.photo'] && <Photo className="wall__photo" image={values['weather.photo']} sizes="(min-width: 800px) 107vw, 200vw" />}
        <ul className="wall__wear" role="list">
          {wear.map((w) => (
            <li key={w.id} className={`wall__${w.id}`}>
              {w.text}
            </li>
          ))}
          {values['wear.feet'] && <li className="wall__feet">{values['wear.feet']}</li>}
        </ul>
      </div>
    </section>
  );
}
