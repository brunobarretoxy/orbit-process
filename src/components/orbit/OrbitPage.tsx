import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Orbit, X } from "lucide-react";
import { useHydrated } from "@tanstack/react-router";
import { navigation } from "./content";
import { Apresentacao } from "./secoes/Apresentacao";
import { VisaoGeral } from "./secoes/VisaoGeral";
import { CicloDeVida } from "./secoes/CicloDeVida";
import { Atividades } from "./secoes/Atividades";
import { Papeis } from "./secoes/Papeis";
import { Artefatos } from "./secoes/Artefatos";
import { Gerenciamento } from "./secoes/Gerenciamento";
import { Qualidade } from "./secoes/Qualidade";
import { Implantacao } from "./secoes/Implantacao";
import { Encerramento } from "./secoes/Encerramento";

function Brand({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand ${small ? "brand-small" : ""}`}>
      <span className="brand-symbol">
        <Orbit strokeWidth={1.7} />
      </span>
      ORBIT<span className="brand-period">.</span>
    </span>
  );
}

export function OrbitPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [current, setCurrent] = useState("inicio");
  const hydrated = useHydrated();
  useEffect(() => {
    const sections = navigation
      .map((n) => document.getElementById(n.id))
      .filter((s): s is HTMLElement => s !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="orbit-site">
      <a className="skip-link" href="#visao-geral">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" aria-label="ORBIT — início">
            <Brand />
          </a>
          <nav aria-label="Navegação principal" className="desktop-nav">
            {navigation.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={current === n.id ? "active" : ""}
                aria-current={current === n.id ? "location" : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#processo">
            Explorar o processo <ArrowUpRight size={15} />
          </a>
          <button
            className="mobile-toggle"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Navegação móvel">
            {navigation.map((n) => (
              <a href={`#${n.id}`} key={n.id} onClick={() => setMobileOpen(false)}>
                {n.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main>
        <Apresentacao />
        <VisaoGeral />
        <CicloDeVida />
        <Atividades />
        <Papeis />
        <Artefatos />
        <Gerenciamento />
        <Qualidade />
        <Implantacao />
        <Encerramento />
      </main>
      <footer className="site-footer">
        <div className="container">
          <div>
            <a href="#inicio" aria-label="ORBIT — voltar ao início">
              <Brand small />
            </a>
            <p>Um processo ágil. Uma evolução constante.</p>
          </div>
          <div className="footer-credit">
            <span>PROJETO ACADÊMICO</span>
            <p>Alisson Bruno · Bruno Barreto · Patrícia Melo</p>
            <p>IFRN - Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte</p>
          </div>
          <a href="#processo">
            Explore a missão <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
      <span className="hydration-marker" data-testid="orbit-ready">
        {hydrated ? "Pronto para explorar" : "Carregando"}
      </span>
    </div>
  );
}
