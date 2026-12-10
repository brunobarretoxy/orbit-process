import { Activity, ArrowUpRight, Check, GitBranch } from "lucide-react";
import { deployment } from "../content";
import { RefreshMark, Section, SectionHeading } from "../Section";

export function Implantacao() {
  return (
    <Section id="implantacao" className="deployment-section">
      <SectionHeading
        number="08"
        label="IMPLANTAÇÃO E MONITORAMENTO"
        title="Da missão ao ambiente de produção."
        text="Uma entrega não termina no deploy. Ela continua em cada sinal que o produto devolve."
        light
      />
      <div className="deployment-layout">
        <div className="deployment-steps">
          {deployment.map((d, i) => (
            <div key={d}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <p>{d}</p>
              {i === 6 ? <Activity size={19} /> : <Check size={17} />}
            </div>
          ))}
        </div>
        <div className="deployment-info">
          <div>
            <span className="icon-box">
              <GitBranch size={23} />
            </span>
            <h3>Práticas que sustentam a operação</h3>
            <ul>
              {[
                "Integração contínua",
                "Entrega e implantação contínuas",
                "Versionamento",
                "Monitoramento de logs",
                "Tratamento de incidentes",
                "Rollback, quando necessário",
              ].map((p) => (
                <li key={p}>
                  <Check size={15} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>ARTEFATOS DA IMPLANTAÇÃO</h4>
            <div className="tags">
              {[
                "Pipeline de implantação",
                "Pacote da versão",
                "Notas de versão",
                "Registro de deploy",
                "Relatórios de monitoramento",
              ].map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="monitoring-banner">
        <RefreshMark />
        <p>
          O monitoramento fornece informações para novas melhorias e{" "}
          <strong>alimenta o próximo ciclo do ORBIT.</strong>
        </p>
        <span>
          UM NOVO CICLO COMEÇA <ArrowUpRight size={16} />
        </span>
      </div>
    </Section>
  );
}
