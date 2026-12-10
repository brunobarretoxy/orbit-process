import { ArrowUp, Orbit } from "lucide-react";
import { Section } from "../Section";

export function Encerramento() {
  return (
    <Section className="closing-section">
      <div className="closing-orbit" aria-hidden="true">
        <Orbit size={60} strokeWidth={1} />
      </div>
      <span className="eyebrow">O PRÓXIMO CICLO JÁ ESTÁ NO HORIZONTE</span>
      <h2>
        A evolução nunca
        <br />
        sai de <span>órbita.</span>
      </h2>
      <p>
        Com ciclos curtos, colaboração e qualidade contínua, o ORBIT transforma necessidades em
        entregas de valor.
      </p>
      <a className="button-primary" href="#inicio">
        Voltar ao início <ArrowUp size={17} />
      </a>
      <span className="closing-slogan">Uma missão. Um processo. Entregas contínuas.</span>
    </Section>
  );
}
