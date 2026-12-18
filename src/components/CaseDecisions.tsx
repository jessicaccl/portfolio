import type { CaseDecision } from '../content/home'
import './CaseDecisions.css'

// Decisões de arquitetura do case: o que foi decidido, por quê e o custo aceito.
export function CaseDecisions({ decisions }: { decisions: CaseDecision[] }) {
  return (
    <section className="case-decisions" aria-labelledby="case-decisions-title">
      <h4 id="case-decisions-title" className="case-decisions__title">
        Decisões de arquitetura
      </h4>
      <ol className="case-decisions__list">
        {decisions.map((decision) => (
          <li key={decision.adr} className="case-decisions__item">
            <p className="case-decisions__adr">{decision.adr}</p>
            <p className="case-decisions__name">{decision.title}</p>
            <p>
              <strong>Por quê.</strong> {decision.why}
            </p>
            <p>
              <strong>Custo aceito.</strong> {decision.cost}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
