import { createFileRoute } from "@tanstack/react-router";
import { OrbitPage } from "../components/orbit/OrbitPage";
import coreAsset from "../assets/orbit-core.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORBIT — Desenvolvimento em movimento contínuo" },
      {
        name: "description",
        content:
          "Conheça o ORBIT: um processo ágil proposto que conecta requisitos, planejamento, desenvolvimento, qualidade e implantação em oito etapas de evolução contínua.",
      },
      { property: "og:title", content: "ORBIT — Uma missão. Um processo. Entregas contínuas." },
      {
        property: "og:description",
        content:
          "Oito etapas conectadas em um ciclo contínuo de evolução de software. Explore o processo ORBIT.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: coreAsset },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: coreAsset },
    ],
  }),
  component: OrbitPage,
});
