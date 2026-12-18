import type { CaseArtifact as Artifact } from '../content/home'
import './CaseArtifact.css'

// **texto** vira negrito: marca as palavras-chave da história (Como, quero, Dado, então...)
function Rich({ text }: { text: string }) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part))
}

// Um artefato real de PO dentro do case, como uma ficha presa no caderno.
export function CaseArtifact({ artifact }: { artifact: Artifact }) {
  return (
    <section className="case-artifact" aria-label={`Artefato de PO: ${artifact.label}`}>
      <p className="case-artifact__label">artefato de PO · {artifact.label}</p>
      {artifact.lines.map((line) => (
        <p key={line} className="case-artifact__line">
          <Rich text={line} />
        </p>
      ))}
      {artifact.list && (
        <ul className="case-artifact__list">
          {artifact.list.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
