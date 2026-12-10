import { FileText } from "lucide-react";
import { steps } from "../content";
import { Section, SectionHeading } from "../Section";

export function Artefatos() {
  return (
    <Section className="artifacts-section">
      <SectionHeading
        number="05"
        label="PRODUTOS DE TRABALHO"
        title="O que cada etapa entrega?"
        text="Artefatos que tornam o progresso visível e mantêm a missão no caminho certo."
      />
      <div className="artifact-timeline">
        {steps.map((s) => (
          <div className="artifact-row" key={s.number}>
            <div className="artifact-step">
              <span>{s.number}</span>
              <strong>{s.short}</strong>
            </div>
            <div className="artifact-tags">
              {s.artifacts.map((a) => (
                <span key={a}>
                  <FileText size={15} />
                  {a}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
