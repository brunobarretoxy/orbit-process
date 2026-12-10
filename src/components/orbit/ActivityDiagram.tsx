import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Plus, Minus, RotateCcw, Move } from "lucide-react";

function Activity({ y, number, label }: { y: number; number: string; label: string }) {
  return (
    <g>
      <rect x="210" y={y} width="390" height="48" rx="15" className="uml-activity" />
      <text x="230" y={y + 29} className="uml-number">
        {number}
      </text>
      <text x="268" y={y + 29}>
        {label}
      </text>
    </g>
  );
}
function Line({ d, feedback = false }: { d: string; feedback?: boolean }) {
  return (
    <path
      d={d}
      className={feedback ? "uml-line uml-feedback" : "uml-line"}
      markerEnd={feedback ? "url(#arrow-feedback)" : "url(#arrow-control)"}
    />
  );
}
export function ActivityDiagram() {
  return (
    <div className="diagram-panel">
      <div className="diagram-caption">
        <div>
          <span className="status-dot" /> DIAGRAMA DE ATIVIDADES UML
        </div>
        <span>
          <Move size={14} /> Arraste para mover · role para ampliar
        </span>
      </div>
      <TransformWrapper
        initialScale={1}
        minScale={0.6}
        maxScale={3}
        centerOnInit
        wheel={{ step: 0.08 }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <div className="diagram-controls">
              <button aria-label="Ampliar diagrama" onClick={() => zoomIn()}>
                <Plus size={18} />
              </button>
              <button aria-label="Reduzir diagrama" onClick={() => zoomOut()}>
                <Minus size={18} />
              </button>
              <button aria-label="Restaurar diagrama" onClick={() => resetTransform()}>
                <RotateCcw size={17} />
              </button>
            </div>
            <TransformComponent wrapperClass="uml-viewport" contentClass="uml-content">
              <svg
                viewBox="0 0 820 1140"
                width="820"
                height="1140"
                role="img"
                aria-label="Diagrama UML do ORBIT: oito atividades, decisões de testes e validação, retornos para correção e refinamento e ciclo de melhoria contínua"
              >
                <defs>
                  <marker
                    id="arrow-control"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                  >
                    <path d="M0,0 L8,4 L0,8 Z" className="uml-arrow" />
                  </marker>
                  <marker
                    id="arrow-feedback"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                  >
                    <path d="M0,0 L8,4 L0,8 Z" className="uml-arrow-feedback" />
                  </marker>
                </defs>
                <circle cx="405" cy="25" r="9" className="uml-start" />
                <Line d="M405 34 V65" />
                <Activity y={65} number="01" label="Levantamento e refinamento de requisitos" />
                <Line d="M405 113 V142" />
                <Activity y={142} number="02" label="Documentação dos requisitos" />
                <Line d="M405 190 V219" />
                <Activity y={219} number="03" label="Planejamento da iteração" />
                <Line d="M405 267 V296" />
                <Activity y={296} number="04" label="Desenvolvimento de funcionalidades" />
                <Line d="M405 344 V373" />
                <Activity y={373} number="05" label="Revisão e refatoração do código" />
                <Line d="M405 421 V450" />
                <Activity y={450} number="06" label="Integração e execução dos testes" />
                <Line d="M405 498 V525" />
                <path d="M405 525 L440 560 L405 595 L370 560 Z" className="uml-decision" />
                <text x="450" y="552">
                  Testes aprovados?
                </text>
                <Line d="M405 595 V641" />
                <text x="415" y="620" className="uml-guard">
                  [sim]
                </text>
                <Line d="M370 560 H110 V525" feedback />
                <text x="128" y="546" className="uml-guard">
                  [não]
                </text>
                <rect x="27" y="480" width="165" height="45" rx="13" className="uml-activity" />
                <text x="110" y="507" textAnchor="middle">
                  Registrar e corrigir defeitos
                </text>
                <Line d="M110 480 V430 H185 V474 H210" feedback />
                <Activity y={641} number="07" label="Revisão e validação do incremento" />
                <Line d="M405 689 V719" />
                <path d="M405 719 L440 754 L405 789 L370 754 Z" className="uml-decision" />
                <text x="450" y="746">
                  Incremento aprovado?
                </text>
                <Line d="M370 754 H18 V89 H210" feedback />
                <text x="230" y="742" className="uml-guard">
                  [não] · refinar requisitos
                </text>
                <Line d="M405 789 V830" />
                <text x="415" y="813" className="uml-guard">
                  [sim]
                </text>
                <Activity y={830} number="08" label="Implantação e monitoramento" />
                <Line d="M405 878 V915" />
                <rect x="290" y="915" width="230" height="46" rx="15" className="uml-operation" />
                <text x="405" y="943" textAnchor="middle">
                  Produto em operação
                </text>
                <Line d="M405 961 V989" />
                <path d="M405 989 L440 1024 L405 1059 L370 1024 Z" className="uml-decision" />
                <text x="450" y="1018">
                  Novas melhorias?
                </text>
                <Line d="M440 1024 H782 V89 H600" feedback />
                <text x="640" y="1007" className="uml-guard">
                  [sim] · novo ciclo
                </text>
                <Line d="M405 1059 V1101" />
                <text x="415" y="1083" className="uml-guard">
                  [não] · encerrar ciclo
                </text>
                <circle cx="405" cy="1115" r="13" className="uml-final" />
                <circle cx="405" cy="1115" r="8" className="uml-start" />
              </svg>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
      <div className="uml-legend">
        <span>● Nó inicial</span>
        <span>▢ Atividade</span>
        <span>◇ Decisão</span>
        <span className="feedback-key">↩ Retorno / melhoria</span>
        <span>◉ Nó final</span>
      </div>
      <p className="diagram-note">
        O nó final encerra a iteração, não a operação do produto. O monitoramento contínuo pode
        iniciar uma nova missão.
      </p>
    </div>
  );
}
