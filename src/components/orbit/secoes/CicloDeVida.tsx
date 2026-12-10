import { ProcessJourney } from "../ProcessJourney";
import { Section, SectionHeading } from "../Section";

export function CicloDeVida() {
  return (
    <Section id="processo" className="process-section">
      <SectionHeading
        number="02"
        label="CICLO DE VIDA"
        title="A jornada de desenvolvimento"
        text="Oito etapas conectadas em um ciclo contínuo de evolução."
      />
      <ProcessJourney />
    </Section>
  );
}
