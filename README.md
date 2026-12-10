# ORBIT

Apresentação acadêmica de uma proposta de processo ágil de desenvolvimento de
software, construída com React, TypeScript, Vite e TanStack Start.

## Organização do projeto

- `src/routes/`: entrada e estrutura da página, conforme o roteamento do TanStack.
- `src/components/orbit/OrbitPage.tsx`: navegação e composição da apresentação.
- `src/components/orbit/secoes/`: as dez seções, na ordem em que aparecem no site.
- `src/components/orbit/content.ts`: conteúdo compartilhado das atividades, papéis
  e artefatos.
- `src/components/orbit/ActivityDiagram.tsx`: diagrama de atividades UML.
- `src/styles.css`: estilos e identidade visual.
- `src/assets/` e `public/`: imagens e outros recursos.
- `src/test/`: testes de navegação e interações.

As seções formam uma única página e são acessadas por âncoras. As pastas de
configuração e integração devem ser preservadas para manter o ambiente de
desenvolvimento e publicação funcionando.

## Executar localmente

Com Node.js 24 e npm instalados:

```sh
npm install
npm run dev
```

Abra o endereço exibido no terminal. O repositório também mantém `bun.lock`;
com Bun instalado, use `bun install --frozen-lockfile` e `bun run dev` para
utilizar as versões registradas no lockfile.

## Validar

```sh
npx tsc --noEmit
npm run lint
npm test
npm run build
npm run build:pages
```

O lint completo ainda aponta divergências de formatação Prettier preexistentes
em vários arquivos e avisos de Fast Refresh; ele não está passando no estado
atual do projeto.

O build padrão mantém a configuração de servidor existente. O build
para Pages pré-renderiza a página e gera os arquivos publicáveis em
`dist/client`. A página usa âncoras para navegar entre seções; não há rotas
adicionais que precisem de fallback de servidor.

## Publicar no GitHub Pages

1. Envie as alterações ao repositório GitHub chamado `orbit-process`.
2. Em **Settings → Pages**, selecione **GitHub Actions** como origem.
3. Na aba **Actions**, execute manualmente o workflow **Publicar no GitHub Pages**
   na branch desejada. Ele instala as dependências do `bun.lock`, executa
   `build:pages` e publica somente `dist/client`. Não há publicação automática
   em pushes.
4. Acesse `https://<usuario-ou-organizacao>.github.io/orbit-process/`.

O caminho base `/orbit-process/` é exclusivo do build de Pages; o desenvolvimento
local e o build padrão continuam usando `/`. Se o nome do repositório mudar,
atualize esse caminho e o `basepath` correspondente em `vite.config.ts`.
Fontes do Google são carregadas pela rede, com fallback local configurado no CSS.
