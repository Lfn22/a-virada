# A Grande Virada do Direito Previdenciário: páginas de captura

Páginas de inscrição do curso online e gratuito **"A Grande Virada do Direito Previdenciário"**, do Professor Victor Carvalho. As aulas são em 12, 13 e 14 de janeiro de 2027, às 20h (Brasília), e o código do lançamento é **VC0127**.

Este repositório tem só o que está no ar em 19/12/2026: o código-fonte, os dois pacotes publicados e a configuração do servidor.

## O que está no ar

Domínio `inscricao.victorcarvalhoadv.com.br`. O site roda na VPS da Hostinger (Nginx) e passa pela Cloudflare.

| Página | Endereço | Pixel da Meta |
|---|---|---|
| Orgânica (copy C) | `/a-virada-inscricao-org/` | Não |
| Obrigado orgânico | `/a-virada-inscricao-org/obrigado/` | Não |
| Meta, uma página por copy | `/a-virada-inscricao-meta-<letra>/` (a, b, d, e, f, g, h, i, j, k) | Sim |
| Obrigado da Meta | `/a-virada-obrigado-meta/` | Sim |

Na Meta não existe página C, porque a copy C é a orgânica.

Pacotes publicados (na raiz do repositório):

- `gv-meta-30.zip`: as 10 páginas da Meta, o obrigado da Meta e a pasta de arquivos compartilhada `a-virada-meta-assets/`. É idêntico ao que sai de `npm run build:meta` com este código.
- `gv-pagina-nova-11.zip`: a página orgânica e o obrigado dela. Foi gerado antes da última mudança na página K. Essa mudança está no código, mas não altera nada que a orgânica mostra; só muda o nome do arquivo JS.

## Como funciona

- **Tecnologia:** React 18, TypeScript e Vite. O resultado são páginas estáticas, sem servidor e sem banco de dados.
- **Leads:** vão para o **ActiveCampaign** pelos formulários nativos (POST em `proc.php`, `no-cors`).
  - Formulário de captura `f=1`: nome, e-mail, telefone (E.164), página de origem (`field[107]`) e UTMs (`field[10]`, `[11]`, `[12]`, `[13]`, `[16]`).
  - Formulário da pesquisa da página de obrigado `f=3`: `field[108]` a `field[117]`.
  - A configuração fica em `app/src/config.ts`.
- **Pixel da Meta:** ID `1026185269536852`, colocado direto no HTML.
  - Só as páginas da Meta carregam o Pixel. O script `scripts/gerar-paginas-meta.mjs` coloca o ID no HTML delas, e a orgânica sai com o ID vazio.
  - O evento `Lead` dispara uma única vez, na página de obrigado (`src/lib/tracking.ts`).
- **Copys:** os textos de cada página ficam em `app/src/copy/copies.ts`, e os tipos em `types.ts`. Cada copy escolhe um layout:

| Layout | Páginas | Arquivo |
|---|---|---|
| `classico` | orgânica, A, B, D, E, G | `src/pages/CapturePage.tsx` |
| `compacta` | F | `src/pages/CapturePage.tsx` |
| `aulas` | H | `src/pages/CapturePage.tsx` |
| `evento` | I, J | `src/pages/CapturePage.tsx` |
| `longa` | K | `src/pages/LongPage.tsx` |

- **Celular:** foto do Victor no topo, logo, texto e o botão **INSCREVA-SE GRATUITAMENTE**, que abre o pop-up. Nas páginas F, H, I e J, o computador mostra o formulário aberto no topo; no celular ele fica escondido e todos os botões abrem o pop-up (`useInscricao` em `CapturePage.tsx`).
- **Estilos:** ficam em `app/src/styles/`. O `secoes.css` acumula regras por página, e as mais recentes estão no fim do arquivo.
- **Página K:** os blocos sem conteúdo (bônus, depoimentos, 2 respostas do FAQ e o link de suporte) estão escondidos pela constante `MOSTRAR_ESPACOS = false` em `LongPage.tsx`. Para que eles apareçam, preencha os `{ placeholder }` em `copies.ts`.

## Rodar e gerar os pacotes

```bash
cd app
cp .env.example .env      # traz o ID do Pixel; o build da Meta para com erro sem ele
npm ci
npm run dev               # desenvolvimento (página orgânica)
npm run build             # orgânica      -> app/dist/
npm run build:meta        # páginas Meta  -> app/dist-meta/
```

Para montar os pacotes no formato que o servidor espera:

```bash
# Meta: o zip contém as pastas a-virada-inscricao-meta-*/, a-virada-obrigado-meta/ e a-virada-meta-assets/
(cd dist-meta && zip -qr ../../gv-meta-NN.zip .)
# Orgânica: o zip contém a pasta a-virada-inscricao-org/
rm -rf /tmp/org && mkdir -p /tmp/org/a-virada-inscricao-org && cp -r dist/. /tmp/org/a-virada-inscricao-org/
(cd /tmp/org && zip -qr "$OLDPWD/../gv-pagina-nova-NN.zip" a-virada-inscricao-org)
```

Use sempre um número novo no nome do zip. Um nome repetido pode baixar a versão antiga por causa do cache do GitHub.

## Testes

Os testes abrem as páginas geradas num navegador, no celular e no computador. Eles interceptam o envio ao ActiveCampaign, então nenhum contato é criado.

```bash
cd app
npx playwright install chromium     # ou: export CHROME_PATH=/caminho/do/chrome
npm run teste:meta     # inscrição nas 10 páginas da Meta e redirecionamento para o obrigado
npm run teste:org      # inscrição na orgânica, obrigado e pesquisa
npm run teste:dobra    # o primeiro botão está na primeira tela? (360x620, 390x665, 1366x650)
```

As imagens dos testes ficam em `app/testes/saida/`.

## Publicar

O passo a passo está em [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Regras do projeto

- **ActiveCampaign:** não alterar nem apagar nada que já existe sem autorização do Lindomar. Isso inclui listas, tags, campos, formulários, automações e contatos.
- **Botão principal:** fica sempre na primeira tela, no celular e no computador. O texto do botão é sempre "INSCREVA-SE GRATUITAMENTE".
- **Ordem do topo:** título, depois o texto ou os bullets, depois o botão.
- **Foto do professor:** na seção do professor, a foto vem antes da descrição.
- **Datas:** o curso é em 12, 13 e 14 de janeiro. Alguns documentos de copy dizem 19 a 21, e essa data está errada.
- **Segredos:** não commitar senhas nem tokens. O `.env` fica fora do git; o `.env.example` só tem o ID público do Pixel.

## Pendências conhecidas

- **Página K:** faltam o material de apoio e outro item incluso, o bônus, os 4 depoimentos, 2 respostas do FAQ e o link de suporte.
- **Afirmações a confirmar com o Victor:** "300 contratos/mês", "Maior Congresso" e "+ de 50 mil alunos".
- **ActiveCampaign:** a descrição da lista `GV27 - A Grande Virada - Leads` ainda diz 19–21. Corrigir só com autorização.

## Estrutura

```
app/                código-fonte (React + Vite)
  src/copy/         textos de cada página
  src/pages/        layouts
  src/components/   formulário, pop-up, seções
  src/styles/       CSS
  scripts/          gerador das páginas da Meta
  testes/           testes com Playwright
gv-meta-30.zip      pacote das páginas da Meta que está no ar
gv-pagina-nova-11.zip  pacote da página orgânica que está no ar
deploy/             trecho do Nginx das páginas da Meta
docs/               passo a passo de publicação e relatório semanal
```
