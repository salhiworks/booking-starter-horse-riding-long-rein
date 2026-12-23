import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The questions, each on its own rail of a fence that runs off both sides of the page. */
export function Questions({ values }: { values: SiteValues }) {
  return (
    <section id="questions" className="asks" aria-labelledby="questions-title">
      <h2 id="questions-title" className="asks__title">
        <Emphasis text={values['questions.title']} />
      </h2>
      <dl>
        {values['questions.items'].map((item, i) => (
          <div key={i} className="ask">
            <dt>{item.q}</dt>
            <dd>{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
