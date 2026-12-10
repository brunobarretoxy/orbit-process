import { steps } from "../content";
import { Section, SectionHeading } from "../Section";

export function Atividades() {
  return (
    <Section className="activities-section">
      <SectionHeading
        number="03"
        label="ATIVIDADES DO PROCESSO"
        title="Cada etapa, um avanço."
        text="Práticas bem definidas. Colaboração constante. Entregas concretas."
      />
      <div className="activity-grid">
        {steps.map((s) => (
          <article className="activity-card" key={s.number}>
            <div className="activity-top">
              <span className="activity-number">{s.number}</span>
              <s.icon size={24} />
            </div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <div className="activity-practices">
              <h4>PRÁTICAS ÁGEIS</h4>
              <p>{s.practices}</p>
            </div>
            <div className="activity-artifacts">
              <h4>PRODUTOS DE TRABALHO</h4>
              <div className="tags">
                {s.artifacts.map((a) => (
                  <span key={a}>{a}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
