import { Check, CircleDot, Info, Radio } from "lucide-react";
import { management } from "../content";
import { Section, SectionHeading } from "../Section";

export function Gerenciamento() {
  return (
    <Section className="management-section">
      <SectionHeading
        number="06"
        label="GERENCIAMENTO DO PROCESSO"
        title="Controle e direção durante toda a missão."
        text="O gerenciamento é transversal: acompanha todas as etapas, conecta pessoas e sustenta a evolução."
      />
      <div className="management-layout">
        <div className="management-dimensions">
          {management.map((m) => (
            <div className="management-item" key={m.title}>
              <span className="icon-box">
                <m.icon size={21} />
              </span>
              <div>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mission-dashboard">
          <div className="dashboard-header">
            <span>
              <Radio size={18} /> Controle da missão
            </span>
            <span className="demo-badge">DEMONSTRATIVO</span>
          </div>
          <div className="dashboard-subheader">
            <span>Sprint ilustrativa</span>
            <span>
              <span className="status-dot" /> Em evolução
            </span>
          </div>
          <div className="kanban-columns">
            {[
              { title: "Pendentes", items: ["Refinar histórias", "Definir critérios"] },
              { title: "Em andamento", items: ["Implementar interface", "Revisar código"] },
              { title: "Concluídas", items: ["Planejar Sprint", "Preparar ambiente"] },
            ].map((col, i) => (
              <div className={`kanban-column column-${i}`} key={col.title}>
                <h4>
                  <span />
                  {col.title}
                  <small>{col.items.length}</small>
                </h4>
                {col.items.map((item, j) => (
                  <div className="kanban-card" key={item}>
                    <span className="task-tag">
                      {i === 2 ? "ENTREGUE" : j === 0 ? "PRODUTO" : "PROCESSO"}
                    </span>
                    <strong>{item}</strong>
                    <div>
                      <span>ORBIT-{i * 2 + j + 1}</span>
                      {i === 2 ? <Check size={13} /> : <CircleDot size={13} />}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="dashboard-disclaimer">
            <Info size={13} /> Painel ilustrativo. As tarefas e os indicadores não são dados reais.
          </p>
        </div>
      </div>
      <div className="management-practices">
        <span>PRÁTICAS DE ACOMPANHAMENTO</span>
        <div className="tags">
          {[
            "Daily Scrum",
            "Quadro Kanban",
            "Sprint Planning",
            "Sprint Review",
            "Sprint Retrospective",
            "Registro de riscos",
            "Acompanhamento de indicadores",
          ].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}
