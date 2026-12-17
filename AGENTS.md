# AGENTS.md

Currículo online de Joir Neto (uma única página). Produção: https://joirneto-dev.vercel.app/. O texto do site está em inglês; este guia e o README estão em português.

## Stack

Next.js 16 (Pages Router), React 19, Tailwind CSS 3 e PostCSS 8. JavaScript puro, sem TypeScript, sem testes, sem ESLint no repositório.

Não migre para App Router, a menos que isso seja o pedido. A página continua em `pages/`.

Node esperado: 24 (`nvm use`, lendo `.nvmrc`). A Vercel lê `engines.node` em `package.json` (`24.x`). Versões aceitas na Vercel hoje são 22, 24 e 26; Node 20 já não sobe em deploy novo. O binário local do Node 26 não inicia nesta máquina porque falta `libatomic.so.1`, então o projeto fica em 24, que a Vercel ainda publica.

## Comandos

```bash
nvm use
npm install
npm run dev      # next dev, http://localhost:3000
npm run build    # next build; o Tailwind remove utilitário que não aparece no código
npm start        # next start, depois do build
```

Não existe suíte de testes. Para uma mudança visual, suba o dev server e confira a página no navegador. Se a mudança mexe em classes Tailwind, rode também `npm run build`: classe montada por concatenação (`'text-' + cor`) não entra no CSS final. Use o nome completo da classe no código-fonte. O scan cobre `./pages/**/*.js` e `./components/**/*.js`.

## Onde mexer

| O quê | Onde |
|---|---|
| Ordem das seções | `pages/index.js` |
| Título, favicons, manifest | `components/PageHead.js`, `public/` |
| Nome, cargo, foto, contatos | `components/Hero/` |
| Texto "What I do" | `components/Summary.js` |
| Experiência | array `positions` em `components/Experience/index.js` |
| Formação | array `degrees` em `components/Education/index.js` |
| Card de repositório e stats | `components/Repos/` |
| Rodapé | `components/Footer.js` |
| Cor, fonte, fundo | `tailwind.config.js`, `styles/globals.css`, fonte em `pages/_app.js` |

A página é só `/`. Hero, Summary, Experience, Education e Footer são estáticos. Não crie rota, pasta `app/` nem camada de dados nova para editar currículo: acrescente o item no array da seção e, se o formato mudar, ajuste o item correspondente (`ExperienceItem`, `EducationItem`).

Cada seção exporta um componente funcional como `export default`. Ao editar um arquivo, copie o estilo que já está nele (aspas, ponto e vírgula e indentação variam entre arquivos).

## GitHub

`getServerSideProps` em `pages/index.js` faz `fetch(\`${process.env.API_URL}/api/getUser\`)` e espera:

```js
{
  user: { public_repos, followers },
  repos: [{ id, full_name, language }]
}
```

Não há rota `pages/api` neste repositório: `API_URL` aponta para outro serviço. Sem essa variável o SSR quebra. Não commite `.env` nem invente fallback com dados falsos. `Repo.js` monta o link `https://github.com/${full_name}` e tira o prefixo `joirneto/` do título.

Links de contato (LinkedIn, GitHub, e-mail, WhatsApp) são dados pessoais. Não altere telefone, e-mail ou URLs sociais salvo pedido explícito.

## Estilo

- Utilitários Tailwind nos `className`. CSS próprio só em `styles/globals.css`.
- Cor da marca: `orange` = `#F05E7B` (`border-orange`, `bg-orange`, `text-orange`). Fundo da página: `#F3F4FB`. A classe `.bg-betwork` (em `globals.css`) aplica esse fundo mais `/images/back-network.png`.
- Fonte: Titillium Web, carregada em `pages/_app.js` e definida como `font-sans` no Tailwind.
- Layout: mobile primeiro; grades de 2 ou 3 colunas a partir de `lg:`.
- Ícones: `react-icons`.

Estas classes estão no código e não geram o efeito do nome parecido: `roudend-lg` (não é `rounded-lg`) e `text-sx` (não é `text-xs`). Não as "corrija" num diff que não pediu ajuste visual.

## Dependências paradas

`photo-sphere-viewer` e `swr` estão no `package.json` e não são importadas pelo código atual. Não remova essas dependências sem pedido. `postcss.config.js` só registra `tailwindcss` e `autoprefixer`.

## Deploy

Vercel, sem `next.config.js` e sem configuração extra. Build de produção depende de `API_URL` no ambiente da Vercel.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
