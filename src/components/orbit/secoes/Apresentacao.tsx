import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CheckCheck,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import { RefreshMark } from "../Section";
import coreAsset from "../../../assets/orbit-core.png";

function CodeIcon() {
  return <span className="code-glyph">&lt;/&gt;</span>;
}
export function Apresentacao() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-copy">
            <div className="hero-badge">
              <span className="status-dot" /> UM NOVO OLHAR PARA O DESENVOLVIMENTO
            </div>
            <h1>
              Desenvolvimento
              <br />
              de software em
              <br />
              <span>movimento contínuo.</span>
            </h1>
            <p className="hero-description">
              Um processo ágil que conecta planejamento, desenvolvimento, qualidade e implantação em
              ciclos de evolução constante.
            </p>
            <div className="hero-actions">
              <a href="#processo" className="button-primary">
                Explorar o processo <ArrowUpRight size={18} />
              </a>
              <a href="#visao-geral" className="button-ghost">
                Conhecer o ORBIT <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-slogan">
              <span />
              Uma missão. Um processo. Entregas contínuas.
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={coreAsset}
              alt="Núcleo digital ORBIT envolvido por trajetórias orbitais luminosas azuis e turquesa"
              width="1024"
              height="1024"
              fetchPriority="high"
            />
            <div className="orbit-label label-top">
              <span className="tiny-icon">
                <CodeIcon />
              </span>
              <div>
                Desenvolvimento<span>Construindo possibilidades</span>
              </div>
              <span className="status-dot" />
            </div>
            <div className="orbit-label label-bottom">
              <span className="tiny-icon">
                <CheckCheck size={18} />
              </span>
              <div>
                Entrega contínua<span>Valor a cada nova órbita</span>
              </div>
              <span className="mini-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="orbit-coordinate">ORBIT SYSTEM / CONTINUOUS EVOLUTION</div>
          </div>
        </div>
        <div className="hero-indicators">
          <div>
            <span className="indicator-icon">08</span>
            <span>
              <strong>Etapas conectadas</strong>
              <small>Uma jornada completa</small>
            </span>
          </div>
          <div>
            <RefreshMark />
            <span>
              <strong>Desenvolvimento iterativo</strong>
              <small>Evolução em cada ciclo</small>
            </span>
          </div>
          <div>
            <ShieldCheck />
            <span>
              <strong>Qualidade contínua</strong>
              <small>Confiança em cada entrega</small>
            </span>
          </div>
          <div>
            <Rocket />
            <span>
              <strong>Entrega de valor</strong>
              <small>Do planejamento à produção</small>
            </span>
          </div>
        </div>
        <a className="scroll-hint" href="#visao-geral">
          DESCUBRA A MISSÃO <ChevronDown size={15} />
        </a>
      </div>
    </section>
  );
}
