import { useState } from "react";
import { ArrowRight, CircleDot, GitBranch, Info, Orbit, Workflow } from "lucide-react";
import { steps } from "./content";
import { ActivityDiagram } from "./ActivityDiagram";
import { RefreshMark } from "./Section";

export function ProcessJourney() {
  const [active, setActive] = useState(0);
  const [view, setView] = useState<"cycle" | "uml">("cycle");
  const step = steps[active] ?? steps[0]!;
  const Icon = step.icon;
  return (
    <>
      <div className="process-toolbar">
        <span>
          <CircleDot size={15} /> Explore cada etapa da missão
        </span>
        <div className="segmented" role="group" aria-label="Visualização do processo">
          <button aria-pressed={view === "cycle"} onClick={() => setView("cycle")}>
            <Orbit size={16} /> Ciclo do processo
          </button>
          <button aria-pressed={view === "uml"} onClick={() => setView("uml")}>
            <Workflow size={16} /> Diagrama UML
          </button>
        </div>
      </div>
      {view === "cycle" ? (
        <div className="journey-panel">
          <div className="stage-track">
            {steps.map((s, index) => (
              <button
                key={s.number}
                className={`stage ${active === index ? "selected" : ""}`}
                aria-label={`Etapa ${s.number}: ${s.title}`}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <span className="stage-node">
                  <s.icon size={23} />
                </span>
                <span className="stage-number">{s.number}</span>
                <span className="stage-name">{s.short}</span>
              </button>
            ))}
          </div>
          <div className="cycle-return">
            <RefreshMark /> <span>Feedback e monitoramento alimentam um novo ciclo</span>
            <span className="return-line" />
          </div>
          <div className="selected-step">
            <div className="selected-step-heading">
              <span className="icon-box">
                <Icon size={25} />
              </span>
              <div>
                <span className="eyebrow">ETAPA {step.number} / 08</span>
                <h3>{step.title}</h3>
              </div>
            </div>
            <p>{step.description}</p>
            <div className="step-details">
              <div>
                <h4>PRÁTICAS ÁGEIS</h4>
                <p>{step.practices}</p>
              </div>
              <div>
                <h4>PRODUTOS DE TRABALHO</h4>
                <div className="tags">
                  {step.artifacts.map((a) => (
                    <span key={a}>{a}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="journey-footer">
            <span>
              <Info size={14} /> Clique nas etapas para conhecer as atividades.
            </span>
            <button onClick={() => setActive((active + 1) % steps.length)}>
              Próxima etapa <ArrowRight size={16} />
            </button>
          </div>
        </div>
      ) : (
        <ActivityDiagram />
      )}
      <div className="decision-notes">
        <div>
          <GitBranch size={20} />
          <p>
            <strong>Testes não aprovados?</strong> Registrar e corrigir defeitos, depois executar
            novos testes.
          </p>
        </div>
        <div>
          <GitBranch size={20} />
          <p>
            <strong>Incremento não aprovado?</strong> Retornar ao refinamento dos requisitos e
            incorporar o feedback.
          </p>
        </div>
        <div>
          <RefreshMark />
          <p>
            <strong>Melhorias em produção?</strong> O monitoramento alimenta a próxima iteração.
          </p>
        </div>
      </div>
    </>
  );
}
