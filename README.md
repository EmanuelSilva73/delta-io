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

### Formulários (sem servidor)

Ao enviar, o pedido vai para o e-mail pelo [Web3Forms](https://web3forms.com) e abre o
WhatsApp com a mensagem pronta. Configure em `.env.production` ou nas variáveis de build
da Cloudflare:

- `VITE_WEB3FORMS_KEY`: chave do Web3Forms. Com ela, o hCaptcha aparece nos formulários.
  No painel do Web3Forms, escolha hCaptcha em "Block Spam".
- `VITE_WHATSAPP`: número que recebe os pedidos (55 + DDD + número). Vazio = usa o
  WhatsApp cadastrado no painel.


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
