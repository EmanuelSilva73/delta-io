# Delta.io — site

Site público em `src/site` (páginas geradas a partir do design no Claude Design) e painel
de edição em `/deltaio` (`src/admin`, Directus).

## Site público

- **Páginas:** `src/site/pages`, uma por rota. Rotas, títulos e descrições (SEO) ficam em
  `src/site/routes.js`.
- **Topo, rodapé e formulário:** `src/site/components`.
- **Estilos:** `src/site/site.css`. Tudo fica dentro de `.dl-site`, para não afetar o painel.
- **Lógica das telas:** cada página tem uma classe `Component` com `state` e `renderVals()`.
  `src/site/dc.js` liga isso ao Vue.
- **Contatos e redes:** vêm de "Sobre a Delta.io" no painel (`src/site/contact.js`).

### Formulários

Ao enviar, o formulário abre o WhatsApp com a mensagem pronta e manda o pedido para
`/api/contato` (`worker/index.js`). O Worker confere o **Cloudflare Turnstile** (proteção contra
robôs, quase sempre sem nenhuma ação do visitante) e envia o pedido por e-mail pelo
**Cloudflare Email Service**.

Configuração no painel da Cloudflare:

1. **Turnstile:** crie um widget para deltaio.com.br (modo Managed). A chave do site vai em
   `VITE_TURNSTILE_SITEKEY` (variável de build). A chave secreta vai no Worker:
   `npx wrangler secret put TURNSTILE_SECRET`.
2. **Email Service:** ative o Email Sending para deltaio.com.br e verifique o endereço que recebe
   os pedidos (`CONTACT_TO` em `wrangler.jsonc`). No plano gratuito, só é possível enviar para
   endereços verificados.
3. `VITE_WHATSAPP`: número que recebe os pedidos (55 + DDD + número). Vazio = usa o WhatsApp
   cadastrado no painel.


## Blog

O blog é escrito em um painel (Directus) que roda em um notebook, sem servidor. O painel copia os
artigos publicados para `src/data/blog` e as fotos para `public/blog`, monta o site e envia ao
GitHub; o Cloudflare publica. Com o notebook desligado, o site continua no ar. Sem artigo
publicado, o blog some do menu, da página inicial e do sitemap.

**Instalar no Windows** (com Git e Bun), no PowerShell:

```powershell
git clone -b blog https://github.com/EmanuelSilva73/delta-io $HOME\projetos\delta-io; cd $HOME\projetos\delta-io; bun install; .\Painel.bat
```

Na primeira vez, ele pede e-mail e senha para criar o login e cria os ícones **Painel Delta.io** e
**Desligar Delta.io**. O painel abre em http://localhost:8056 (porta e sessão próprias, para conviver
com outro Directus no mesmo computador) e liga junto com o Windows.

- O envio acontece a cada 10 minutos; na hora, `bun run publicar`.
- O painel publica no ramo em que a pasta está: `blog` (prévia) ou `main` (site oficial). Quando o
  blog entra no `main`, ele troca sozinho ao ser reaberto.
- Cópia de segurança diária em `directus/backups` (7 últimas). Mensagens em
  `directus/database/painel.log`.
- `directus/.env`, o banco e as cópias nunca vão para o GitHub.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
bun install
```

### Compile and Hot-Reload for Development

```sh
bun dev
```

### Compile and Minify for Production

```sh
bun run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
bun lint
```

## SEO e pré-renderização

`bun run build` gera o site e depois pré-renderiza as páginas públicas (`src/entry-server.js` +
`scripts/prerender.mjs`): cada rota de `src/site/routes.js` vira um HTML pronto (`dist/sobre.html`,
`dist/servicos.html`...), com título, descrição, canonical, Open Graph, Twitter e dados estruturados
(JSON-LD). Endereços inexistentes respondem 404 com `dist/404.html`. Ao criar uma página nova,
adicione a rota em `src/site/routes.js` (com `title` e `description`) e no `public/sitemap.xml`.

Cabeçalhos de segurança e cache ficam em `public/_headers`. O Google Analytics só carrega depois
do "Entendi" no aviso de cookies (`src/site/consent.js`).
