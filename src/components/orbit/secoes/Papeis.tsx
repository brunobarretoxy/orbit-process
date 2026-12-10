import { UsersRound } from "lucide-react";
import { roles } from "../content";
import { Section, SectionHeading } from "../Section";

export function Papeis() {
  return (
    <Section id="equipe" className="team-section">
      <SectionHeading
        number="04"
        label="PAPÉIS E RESPONSABILIDADES"
        title="Cada especialista tem sua missão."
        text="Uma equipe multidisciplinar, conectada pelo mesmo propósito."
        light
      />
      <div className="roles-grid">
        {roles.map((r) => (
          <article className="role-card" key={r.title}>
            <r.icon size={27} />
            <span className="role-subtitle">{r.subtitle}</span>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
            <div className="role-action">
              <span>ATUAÇÃO NO PROCESSO</span>
              <p>{r.action}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="team-note">
        <UsersRound size={18} /> Em equipes menores, um profissional pode assumir mais de um papel,
        conforme a necessidade do projeto.
      </p>
    </Section>
  );
}
