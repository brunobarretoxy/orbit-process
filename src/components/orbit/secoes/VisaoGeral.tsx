import { Orbit, Info } from "lucide-react";
import { pillars } from "../content";
import { Section, SectionHeading } from "../Section";

export function VisaoGeral() {
  return (
    <Section id="visao-geral" className="overview-section">
      <SectionHeading
        number="01"
        label="VISÃO GERAL"
        title="O que é o ORBIT?"
        text="Da primeira ideia à evolução do produto. Tudo conectado."
      />
      <div className="overview-intro">
        <p>
          O ORBIT é uma proposta de processo ágil de desenvolvimento de software que organiza o
          trabalho em <strong>etapas iterativas e colaborativas</strong>, desde a identificação das
          necessidades até a entrega e evolução do produto.
        </p>
        <div className="overview-note">
          <Orbit size={25} />
          <span>
            Um processo conectado.
            <br />
            <strong>Infinitas possibilidades de evolução.</strong>
          </span>
        </div>
      </div>
      <div className="pillar-grid">
        {pillars.map((p, i) => (
          <article className="pillar-card" key={p.title}>
            <span className={`icon-box tone-${i}`}>
              <p.icon size={25} />
            </span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <span className="pillar-line" />
          </article>
        ))}
      </div>
      <div className="reference-panel">
        <div>
          <span className="eyebrow">BASES DO NOSSO PROCESSO</span>
          <h3>Metodologias e práticas de referência</h3>
        </div>
        <div className="reference-items">
          <div>
            <span className="reference-dot" />
            <strong>Scrum</strong>
            <p>Sprints, planejamento, reuniões e retrospectivas.</p>
          </div>
          <div>
            <span className="reference-dot" />
            <strong>Kanban</strong>
            <p>Visualização do fluxo e acompanhamento das tarefas.</p>
          </div>
          <div>
            <span className="reference-dot" />
            <strong>DevOps</strong>
            <p>Integração, automação, implantação e monitoramento.</p>
          </div>
        </div>
        <p className="reference-disclaimer">
          <Info size={15} /> ORBIT é um processo proposto, inspirado nessas abordagens. Não é uma
          metodologia oficial nem uma implementação integral de cada framework.
        </p>
      </div>
    </Section>
  );
}
