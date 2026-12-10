import { ArrowRight, Check, CheckCheck, Info, ShieldCheck } from "lucide-react";
import { tests } from "../content";
import { Section, SectionHeading } from "../Section";

export function Qualidade() {
  return (
    <Section id="qualidade" className="quality-section">
      <SectionHeading
        number="07"
        label="QUALIDADE E TESTES"
        title="Qualidade em cada etapa."
        text="Qualidade não é uma última verificação. É parte de cada decisão, de cada linha de código e de cada entrega."
      />
      <div className="quality-layout">
        <div className="quality-intro">
          <div className="quality-emblem">
            <ShieldCheck size={58} strokeWidth={1.2} />
            <span className="quality-ring" />
          </div>
          <h3>
            Confiança construída
            <br />
            ao longo do ciclo.
          </h3>
          <p>
            Dos componentes isolados à experiência completa, os testes verificam o software e
            sustentam sua evolução.
          </p>
          <span className="quality-check">
            <CheckCheck size={17} /> Qualidade contínua, não apenas no final.
          </span>
        </div>
        <div className="test-list">
          {tests.map(([title, description], i) => (
            <div key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ShieldCheck size={19} />
            </div>
          ))}
        </div>
      </div>
      <div className="test-flow">
        {[
          "Desenvolvimento",
          "Testes",
          "Identificação de defeitos",
          "Correção",
          "Reteste",
          "Aprovação",
        ].map((t, i) => (
          <div key={t}>
            <span className={i === 5 ? "flow-approved" : ""}>
              {i === 5 && <Check size={15} />}
              {t}
            </span>
            {i < 5 && <ArrowRight size={16} />}
          </div>
        ))}
      </div>
      <p className="quality-note">
        <Info size={16} /> Defeitos encontrados devem ser registrados, priorizados, corrigidos e
        testados novamente antes da aprovação.
      </p>
    </Section>
  );
}
