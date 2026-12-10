# 🪐 ORBIT

### Uma missão. Um processo. Entregas contínuas.

O **ORBIT** é uma proposta acadêmica de processo ágil de desenvolvimento de software.
Ele conecta requisitos, planejamento, desenvolvimento, qualidade e implantação em
um ciclo de evolução contínua, apresentado em um site interativo.

O projeto foi desenvolvido para a disciplina de **Processo Ágil de Desenvolvimento
de Software**, do curso de Tecnologia em Análise e Desenvolvimento de Sistemas do
**Instituto Federal do Rio Grande do Norte (IFRN)**.

## Sobre a proposta

O ORBIT organiza o trabalho em etapas iterativas e colaborativas, desde a identificação
das necessidades até a entrega e a evolução do produto. Seu objetivo é tornar o
processo visível, relacionando atividades, pessoas, práticas e produtos de trabalho.

A proposta se inspira em conceitos e práticas de **Scrum**, **Kanban** e **DevOps**.
O ORBIT não é uma metodologia oficial nem uma implementação integral desses frameworks.

## 🚀 As oito atividades

| Etapa | Atividade | Objetivo |
| :---: | --- | --- |
| 01 | Levantamento e refinamento de requisitos | Identificar necessidades, compreender o problema e definir funcionalidades. |
| 02 | Documentação dos requisitos | Registrar requisitos, regras de negócio e critérios de aceitação. |
| 03 | Planejamento da iteração | Priorizar funcionalidades, estimar esforços e definir o objetivo da Sprint. |
| 04 | Desenvolvimento de funcionalidades | Implementar as funcionalidades de acordo com os requisitos definidos. |
| 05 | Revisão e refatoração do código | Analisar e melhorar o código sem alterar seu comportamento esperado. |
| 06 | Integração e execução dos testes | Integrar componentes e verificar requisitos e critérios estabelecidos. |
| 07 | Revisão e validação do incremento | Apresentar o incremento, verificar a aceitação e coletar feedback. |
| 08 | Implantação e monitoramento | Publicar a versão aprovada e acompanhar seu funcionamento. |

O feedback, a correção de defeitos e o monitoramento podem alimentar novas iterações.

## Explore o site

A apresentação reúne, em uma única página responsiva:

- **Ciclo interativo:** selecione cada etapa para consultar sua descrição, práticas
  ágeis e produtos de trabalho.
- **Diagrama de atividades UML:** visualize atividades, decisões e retornos, com
  controles de zoom e movimentação.
- **Atividades, papéis e artefatos:** conheça as responsabilidades da equipe e
  os produtos de trabalho associados ao processo.
- **Gerenciamento, qualidade e operação:** explore práticas de acompanhamento,
  estratégias de testes, implantação e monitoramento.
- **Navegação por seções:** acesse o conteúdo pelo menu, inclusive em dispositivos
  móveis.

O painel de acompanhamento exibido no site é **ilustrativo**; suas tarefas e
indicadores não representam dados reais de projeto.

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| React e TypeScript | Construção e tipagem da interface. |
| Vite e TanStack Start | Desenvolvimento, roteamento e geração da aplicação. |
| Tailwind CSS e CSS | Estilização e identidade visual. |
| Lucide React | Ícones da interface. |
| react-zoom-pan-pinch | Interação com o diagrama UML. |
| Vitest e Testing Library | Testes automatizados. |

## Executar localmente

**Pré-requisitos:** Node.js 24 e npm.

Na pasta do projeto, instale as dependências e inicie o servidor:

```bash
npm install
npm run dev
```

Abra no navegador o endereço local exibido no terminal. Mantenha o servidor em
execução enquanto utiliza o site.

O repositório também inclui `bun.lock`. Para instalar as versões registradas com
Bun, use `bun install --frozen-lockfile` e, em seguida, `bun run dev`.

### Validação

```bash
npx tsc --noEmit    # Verificação de tipos
npm run lint        # Análise estática
npm test            # Testes automatizados
npm run build       # Build de produção
npm run build:pages # Build estático para GitHub Pages
```

O lint apresenta seis avisos de Fast Refresh em componentes de interface
compartilhados, sem impedir sua execução.

## Estrutura do repositório

```text
src/
├── assets/                 # Imagens e ícone
├── components/
│   ├── orbit/
│   │   ├── secoes/         # Dez seções da apresentação
│   │   ├── ActivityDiagram.tsx
│   │   ├── OrbitPage.tsx
│   │   ├── ProcessJourney.tsx
│   │   └── content.ts      # Dados compartilhados do processo
│   └── ui/                 # Componentes de interface
├── routes/                 # Rotas e estrutura da página
├── test/                   # Testes automatizados
└── styles.css              # Estilos e identidade visual
public/                     # Recursos públicos
```

## GitHub Pages

O projeto está preparado para gerar uma versão estática em `dist/client` com
`npm run build:pages`. O caminho configurado é `/orbit-process/`, destinado a
um repositório chamado `orbit-process`.

Para publicar, envie as alterações ao repositório, selecione **GitHub Actions**
em **Settings → Pages** e execute manualmente o workflow **Publicar no GitHub
Pages** na aba **Actions**. Se o repositório tiver outro nome, ajuste o caminho
base e o `basepath` em `vite.config.ts` antes da publicação.

## 👩‍🚀 Integrantes

- Alisson Bruno
- Bruno Barreto
- Patrícia Melo

**Instituição:** Instituto Federal do Rio Grande do Norte (IFRN).

---

<div align="center">
  <strong>ORBIT · Desenvolvimento de software em movimento contínuo</strong>
</div>
