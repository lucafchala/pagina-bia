# pagina-bia

Página pessoal da Beatriz Ferriani: abertura, sobre e interesses.

**No ar:** <https://bia.lucafchala.com> (Cloudflare Workers, só arquivos estáticos; publica cada push na `main`).

## Como é feito

Um arquivo só, `index.html`, com o CSS e o JavaScript dentro, sem build. As fontes (Cormorant Garamond e DM Sans) ficam em `fonts/`, no próprio site; nada é pedido ao Google.

- `wrangler.jsonc` publica a raiz do repositório como site.
- `404.html` é a página de endereço errado, ligada por `not_found_handling` no `wrangler.jsonc`. Sem ela, a tela ficava em branco.
- `_headers` põe os cabeçalhos de segurança (CSP: nada carrega de fora; o site não abre dentro de outro). A CSP só aceita os dois scripts do `index.html`, pelo hash de cada um. Mudou um script? `node --test tests/*.test.mjs` diz o hash novo; sem trocar no `_headers`, o script não roda. A mesma regra barra o script contra robôs da Cloudflare, e com ele o cookie de 1 ano que ele gravava.
- `.assetsignore` lista o que **não** pode ir ao ar (`.git`, a configuração do wrangler). Arquivo novo que não seja da página entra nessa lista.

Para ver localmente, abra o `index.html` no navegador, ou rode `npx wrangler dev`.

## Pendente

- **Contato:** a seção está comentada no `index.html`, porque o e-mail, o Instagram e o WhatsApp eram exemplos. Com os endereços de verdade, é só trocar e tirar o comentário.
