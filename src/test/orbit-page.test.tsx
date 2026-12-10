import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { OrbitPage } from "@/components/orbit/OrbitPage";

describe("ORBIT interactions", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders all ten sections and selects the requested process stage", () => {
    const { container } = render(<OrbitPage />);

    const sections = [...container.querySelectorAll("main > section")];
    expect(sections.map((section) => section.querySelector("h1, h2")?.textContent)).toEqual([
      expect.stringContaining("Desenvolvimento"),
      "O que é o ORBIT?",
      "A jornada de desenvolvimento",
      "Cada etapa, um avanço.",
      "Cada especialista tem sua missão.",
      "O que cada etapa entrega?",
      "Controle e direção durante toda a missão.",
      "Qualidade em cada etapa.",
      "Da missão ao ambiente de produção.",
      expect.stringContaining("órbita."),
    ]);
    const stage = screen.getByRole("button", { name: "Etapa 03: Planejamento da iteração" });
    fireEvent.click(stage);
    expect(stage).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Sprint Backlog", { selector: ".selected-step span" })).toBeVisible();
  });

  it("opens and closes the mobile navigation after selecting a section", () => {
    render(<OrbitPage />);

    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const navigation = screen.getByRole("navigation", { name: "Navegação móvel" });
    expect(within(navigation).getByRole("link", { name: "Qualidade" })).toHaveAttribute(
      "href",
      "#qualidade",
    );
    fireEvent.click(within(navigation).getByRole("link", { name: "Qualidade" }));
    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).not.toBeInTheDocument();
  });

  it("switches between the process cycle and the activity diagram", () => {
    render(<OrbitPage />);

    fireEvent.click(screen.getByRole("button", { name: "Diagrama UML" }));
    expect(screen.getByRole("img", { name: /Diagrama UML do ORBIT/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ampliar diagrama" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Ciclo do processo" }));
    expect(
      screen.getByRole("button", { name: "Etapa 01: Levantamento e refinamento de requisitos" }),
    ).toBeInTheDocument();
  });
});
