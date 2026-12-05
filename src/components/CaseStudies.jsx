import { caseStudies } from '../content'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

/** Case studies grid — ILLUSTRATIVE outcomes by property type (replace with verified stories). */
export default function CaseStudies() {
  return (
    <section id="case-studies" className="section bg-sand/40">
      <div className="container-mhms">
        <SectionHeading
          eyebrow={caseStudies.eyebrow}
          title={caseStudies.title}
          intro={caseStudies.intro}
        />

        <div className="reveal mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.items.map((c) => (
            <article key={c.title} className="card flex flex-col p-7">
              <span className="mb-4 inline-block self-start rounded-full bg-clay-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-clay-600">
                {c.segment}
              </span>
              <h3 className="font-display text-xl font-semibold text-espresso">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso/70">{c.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.highlights.map((h) => (
                  <li
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-espresso/70"
                  >
                    <Icon name="check" className="h-3.5 w-3.5 text-clay-500" /> {h}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="reveal mt-8 text-center text-sm text-espresso/50">
          Illustrative outcomes · verified client stories added on request
        </p>
      </div>
    </section>
  )
}
