# Weekly Report — 14 a 18 de Dezembro 2026

> Período: segunda-feira, 14/12/2026, a sexta-feira, 18/12/2026. Houve deploy na segunda e na terça (página orgânica) e na sexta (as 10 páginas da Meta e a página de obrigado da Meta, publicadas pela primeira vez às 14h42 e atualizadas às 16h14). O próximo a subir é o pacote `gv-meta-27.zip`, que leva as páginas F e I para o estilo com o título em faixa dourada, e, se o Lindomar confirmar, o `gv-pagina-nova-9.zip` da página orgânica e a página PrevFlix em `prevflix.victorcarvalhoadv.com.br`. Os fatos mais importantes da semana: a página orgânica do lançamento "A Grande Virada do Direito Previdenciário" (código VC0127) entrou no ar com os leads chegando ao ActiveCampaign, e as 10 páginas de captura para tráfego pago da Meta foram construídas, testadas de ponta a ponta com inscrições reais de teste e publicadas no mesmo dia.

## Resumo Executivo

- O advogado que chega pelo tráfego orgânico tem uma página de inscrição no ar (`/a-virada-inscricao-org/`), com formulário em popup, página de obrigado com pesquisa de 10 perguntas e botão para o grupo do WhatsApp. Os dados vão direto para a lista `GV27 - A Grande Virada - Leads` no ActiveCampaign, com a tag `VC0127`.
- O advogado que chega por anúncio da Meta tem 10 páginas diferentes, uma por copy (letras A, B, D, E, F, G, H, I, J e K), cada uma em seu próprio endereço, para a equipe comparar o custo por lead de cada copy. Todas levam a uma página de obrigado própria da Meta, separada da orgânica.
- Em todas as páginas da Meta, o botão de inscrição aparece inteiro na primeira tela do iPhone comum (390 px) e do notebook (1366 × 650). Depois do pacote 27, isso vale também para celulares pequenos (360 px).
- Quem se inscreve dispara o evento `Lead` do Pixel da Meta uma única vez, na página de obrigado, e a origem do lead (página e UTMs) fica gravada no contato do ActiveCampaign.
- Os nomes novos das 3 aulas aparecem em todas as páginas que listam as aulas.
- O teste de foto do Victor no topo da primeira dobra está montado: A, D e G com foto no topo, B e E sem, para comparar.
- As páginas H, I, J e F ganharam topos redesenhados a partir dos modelos que o Lindomar mandou (arte com destaques, título em faixa dourada e campo "Seu WhatsApp com DDD").
- A página PrevFlix (área de replays para alunos) foi empacotada para subir em `prevflix.victorcarvalhoadv.com.br`. Não está confirmada no ar.

Produção hoje: não há repositório git nem banco de dados próprio. O projeto é um site estático (React + Vite) servido pelo Nginx na VPS `srv1209340` (Hostinger), atrás da Cloudflare, no domínio `inscricao.victorcarvalhoadv.com.br`. Na Meta está no ar o `gv-meta-26.zip` (JS `captura-DcEjd33w.js`), confirmado pela saída do `unzip` que o Lindomar colou às 16h14. Na orgânica, o último pacote com instalação confirmada é o `gv-pagina-nova-7.zip` (15/12); o `gv-pagina-nova-8.zip` (17/12, logo nova) e o `gv-pagina-nova-9.zip` (18/12) não têm instalação confirmada. O Lindomar disse às 16h14 que "a orgânica já está certa"; qual pacote está nela fica a conferir. Os dados dos leads ficam no ActiveCampaign.

**0 commits (projeto sem git); 4 dias com entregas registradas (14, 15, 17 e 18/12); 0 migrations; 4 deploys confirmados (orgânica em 14/12 e 15/12; Meta em 18/12, duas vezes).**

## Linha do tempo

Sem git, as referências são os pacotes zip gerados em `export/`, com a hora local (UTC−3) do arquivo.

| Data | O que aconteceu |
|---|---|
| Seg 14/12 | Canvas de design criado (09h35). Página orgânica construída em React + Vite, primeiro pacote `a-grande-virada-site.zip` (15h40). Ligação com o ActiveCampaign: criação da lista, das tags, dos campos e dos formulários `GV27`. Correção dos leads que não chegavam (campo isca preenchido pelo preenchimento automático do navegador). Primeiro deploy na VPS com `gv-pagina-nova.zip` (16h55); ajustes até `gv-pagina-nova-5.zip` (17h50). Criação da tag `VC0127` e do campo `GV27 - Acompanha o Expert`, autorizada pelo Lindomar. |
| Ter 15/12 | Troca da logo e do ícone da aba. Deploy confirmado do `gv-pagina-nova-7.zip` (853104 bytes). Pacote de transição `a-grande-virada-handoff.zip` (08h05) para continuar em outra conta. |
| Qua 16/12 | Nenhuma entrega registrada nos arquivos. A conferir se houve trabalho fora desta sessão. |
| Qui 17/12 | Construção das páginas da Meta a partir de 9 copys do Google Doc: `gv-meta-1.zip` a `gv-meta-4.zip` (15h56–16h51). Snippet do Nginx `a-virada-meta.conf`. Página orgânica com a logo nova: `gv-pagina-nova-8.zip` (16h51). |
| Sex 18/12 manhã | Fotos e fundos por página, depois revertidos a pedido ("volta todas as páginas pra primeira configuração"). Criação da página longa K. Novos nomes das aulas. Botão na primeira dobra em todas as páginas. Pacotes `gv-meta-5.zip` a `gv-meta-20.zip` (07h52–14h23). |
| Sex 18/12 14h42 | Deploy das páginas da Meta (`gv-meta-20.zip`): configuração do Nginx, 10 páginas, obrigado e assets. Todas responderam 200. |
| Sex 18/12 14h56 | Teste automático real nas 10 páginas, com inscrição de teste em cada uma e conferência dos contatos no ActiveCampaign, só leitura. |
| Sex 18/12 15h10–16h48 | Ordem "texto antes do botão", teste de foto no topo (A, D, G), topos novos da H, J, F e I, troca de fotos da H. Pacotes `gv-meta-21.zip` a `gv-meta-27.zip` e `gv-pagina-nova-9.zip`. Deploy do `gv-meta-26.zip` às 16h14. |
| Sex 18/12 16h54 | Página PrevFlix empacotada (`prevflix-1.zip`). O Lindomar subiu o zip original no repositório `Lfn22/prevflix`. |
| Previsto | Deploy do `gv-meta-27.zip` e, se confirmado, do `gv-pagina-nova-9.zip` e da PrevFlix (DNS, Nginx e certificado). |

## Deploys da semana

### Deploy 1 e 2 — página orgânica (14/12 e 15/12)

| Entrega | Migration | Benefício para o advogado que se inscreve |
|---|---|---|
| Página de captura orgânica com popup de inscrição | — | Inscrição em 3 campos (nome, telefone, e-mail), sem sair da página. |
| Página de obrigado com pesquisa de 10 perguntas, uma por vez | — | Responde rápido e entra no grupo do WhatsApp no fim. |
| Envio para o ActiveCampaign (formulários nativos, `proc.php`) | — | O lead entra na lista e recebe a automação do lançamento. |
| Logo nova e ícone da aba (15/12) | — | Identidade visual do lançamento correta. |

- Cadeia de migrations: não se aplica (sem banco).
- Variáveis de ambiente novas: nenhuma. A conta do ActiveCampaign, os IDs dos formulários (captura `f=1`, pesquisa `f=3`) e o Pixel `1026185269536852` estão no código (`app/src/config.ts`).
- Estruturas criadas no ActiveCampaign, com autorização do Lindomar: lista `GV27 - A Grande Virada - Leads` (id 101), tags `GV27-inscrito`, `GV27-pesquisa-ok` e `VC0127`, campos 107 a 117 (página de origem e respostas da pesquisa), formulários `GV27 - Captura` (id 1) e `GV27 - Pesquisa` (id 3). Nenhuma automação foi tocada.
- Passos de atenção: cada pacote precisa de nome novo no GitHub, porque um nome repetido baixa a versão em cache. É preciso conferir o `Length` do `wget` antes do `unzip`.
- Rollback: subir de novo o pacote anterior (`gv-pagina-nova-<n-1>.zip`) com o mesmo `wget` + `unzip -o`.

### Deploy 3 e 4 — páginas da Meta (18/12, 14h42 e 16h14)

| Entrega | Migration | Benefício para o advogado que vem do anúncio |
|---|---|---|
| 10 páginas `/a-virada-inscricao-meta-<a,b,d,e,f,g,h,i,j,k>/` | — | Cada anúncio leva a uma página com a copy dele. A equipe compara qual converte mais. |
| Página de obrigado da Meta `/a-virada-obrigado-meta/` | — | Mesmo fluxo da orgânica, separado para medir. |
| Contador regressivo em F, G e H (J tinha contador até o pacote 23) | — | Urgência para a data das aulas. |
| Página longa K | — | Página no estilo de página de vendas. **Ainda com espaços para preencher.** |
| Topos novos (H, J; F e I no pacote 27) e teste de foto no topo (A, D, G) | — | Primeira tela mais clara, com o botão sempre visível. |

- Cadeia de migrations: não se aplica.
- Variáveis de ambiente novas: nenhuma.
- Configuração nova no servidor: `/etc/nginx/snippets/a-virada-meta.conf`, criado por heredoc, com 3 blocos `location` (redireciona endereço sem barra final, cache longo em `/a-virada-meta-assets/`, `no-cache` nas páginas). Incluído em `/etc/nginx/sites-available/a-virada`, com backup em `/root/a-virada.nginx.bak`; `nginx -t` OK e reload feito.
- Passos de atenção: os assets são compartilhados entre as 10 páginas. Um pacote novo sobrescreve tudo de uma vez.
- Rollback: `unzip -o` de um `gv-meta-<n>.zip` anterior. Para desfazer o Nginx: `cp /root/a-virada.nginx.bak /etc/nginx/sites-available/a-virada && nginx -t && systemctl reload nginx`.

### Previsto

- `gv-meta-27.zip` (2519746 bytes): F e I no estilo faixa, J com o texto do botão menos espaçado.
- `gv-pagina-nova-9.zip` (2370202 bytes): na orgânica, a foto do professor passa a vir antes do texto no celular. A primeira tentativa de instalação falhou às 16h14 porque o arquivo baixado não era um zip, provavelmente uma página de erro do GitHub. Depois o Lindomar pediu o pacote para subir. A conferir.
- PrevFlix: registro A `prevflix` → `72.61.221.175` na Cloudflare, arquivos em `/var/www/prevflix`, server block novo no Nginx que reaproveita o certificado do `a-virada`. Se aparecer erro 525 ou 526, ajustar o certificado.

## Funções novas

### 1. Página de captura orgânica

**Desenho:** canvas `e7c9e945-8b1d-41a9-80ae-c6a034081544` (página "Orgânico (Página C)"). Projeto em `/home/claude/virada/app`, sem branch nem worktree (sem git). Build com `npm run build` → `dist/`. Sem migration. Subiu em 14/12.

Benefício para o advogado: entra pela página do Victor, vê data, aulas e professor, e se inscreve em poucos segundos pelo celular.

| Task | O que muda | Commit |
|---|---|---|
| Layout preto com a segunda copy | Versão definitiva da página | — (sem git) |
| Popup com formulário | Inscrição sem sair da página | — |
| Obrigado com pesquisa de 10 perguntas, uma por vez | Coleta de perfil sem cansar | — |
| Logo nova, ícone da aba, ajustes de bullets e H1 | Pedidos de visual do Lindomar | — |

Decisões do Lindomar: usar a versão de fundo preto como definitiva; React + Vite; formulário nativo do ActiveCampaign; Pixel direto no código, sem GTM por enquanto; datas 12, 13 e 14 de janeiro, mesmo com os documentos de copy dizendo 19–21; hospedar na VPS e apontar pela Cloudflare, como nas landing pages de mentores; não alterar nem apagar nada que já existia no ActiveCampaign.

Pendente: link de suporte não informado; descrição da lista no ActiveCampaign ainda diz 19–21; pacote 9 sem instalação confirmada.

### 2. Páginas de captura da Meta (A, B, D, E, F, G, H, I, J, K)

**Desenho:** mesmo canvas, uma aba por página. Copys do Google Doc enviado em 17/12 (sem página C na Meta: a copy C é a orgânica). Build com `npm run build:meta` → `dist-meta/` (`vite.meta.config.ts`, páginas geradas por `scripts/gerar-paginas-meta.mjs`). Pacotes `gv-meta-1.zip` a `gv-meta-27.zip`. Sem migration. Subiu em 18/12.

Benefício para o advogado: cada anúncio leva a uma página com a promessa daquele anúncio, com o botão de inscrição visível sem rolar.

| Task | O que muda | Commit |
|---|---|---|
| Layouts por copy (`classico`, `compacta`, `aulas`, `evento`, `longa`) | Cada copy com sua estrutura | — |
| Contador regressivo | F, G e H (J até o pacote 23) | — |
| Página longa K | Página de vendas sem preço, com espaços tracejados para preencher | — |
| Nomes novos das aulas | Aula 1, 2 e 3 com os títulos de 18/12 | — |
| Botão na primeira dobra | Medido em 360 × 620, 390 × 665 e 1366 × 650 | — |
| Texto antes do botão | Título → texto ou bullets → botão em todas | — |
| Foto do professor antes da descrição | No celular, em todas as páginas | — |
| Teste de foto no topo | A, D e G com foto; B e E sem | — |
| Topo novo da H | Fundo de tribunal e foto palestrando no topo; arte com 4 destaques na seção do professor; campo WhatsApp; botão com subtítulo | — |
| Topo novo da J (pacote 23) e de F e I (pacote 27) | Título em faixa dourada, formulário sem caixa, campo WhatsApp; J e I sem contador | — |

Decisões do Lindomar: uma página por copy, com a letra do endereço igual à letra da copy; pular a página C; formulário na página em E, G, H e I; página de obrigado da Meta separada; contadores nas 4 páginas escolhidas por análise (F, G, H, J); "volta todas as páginas pra primeira configuração" (reverteu fotos e fundos por página); "sempre colocar o botão na primeira dobra no mobile e desktop"; "em todas o botão vem depois do texto"; "a foto do Victor sempre tem que vir antes da descrição"; teste de foto no topo "não em todas"; topos novos de H, J, F e I conforme os prints; na H, "duas fotos repetidas, tem que ser fotos diferentes".

Não conferido: chegada dos eventos no Gerenciador de Eventos da Meta; visual num celular real (só no Chrome em modo celular e no Chrome do Lindomar); entrega dos e-mails e do WhatsApp pelas automações. **A página K não pode receber anúncio antes de preencher os espaços tracejados.** Na J e na I o contador foi retirado porque os modelos não tinham; isso não foi confirmado explicitamente com o Lindomar.

### 3. PrevFlix

**Desenho:** pacote estático enviado pelo Lindomar (`PrevFlix-Lindomar.zip`: `index.html`, `css`, `img`, `fonts`). Testado localmente no celular e no desktop, sem erro de JavaScript nem arquivo faltando. Repositório `Lfn22/prevflix`. Sem migration. Ainda não subiu.

Benefício para o aluno: área com os replays e materiais das aulas, depoimentos e o convite para a pré-inscrição do FAPREV.

Pendente: 7 pontos marcados "TROCAR" no `index.html` (link do FAPREV VITALÍCIO, 3 replays, 3 PDFs); capas provisórias com datas antigas; DNS, Nginx e certificado sem confirmação.

## Correções

### Leads da página orgânica não chegavam à lista (14/12)

O que o usuário percebia: a inscrição parecia concluída, mas o contato não entrava na lista. A pesquisa chegava, a captura não. Causa: o campo isca contra robôs era preenchido pelo preenchimento automático do navegador, e o envio era descartado. Correção: campo isca removido. Conferido com uma inscrição de teste.

### Pacote não atualizava na VPS (14–15/12)

O que o usuário percebia: a página não mudava depois do deploy. Causa: o mesmo nome de arquivo no GitHub (cache) e o `wget` rodando antes de o arquivo estar disponível (404). Correção: nome novo a cada pacote e conferência do `Length`.

### Letras das páginas da Meta trocadas (17/12)

Os arquivos seguiam a ordem a…i, e o documento seguia Página A…J. Renomeados para a letra do documento.

### Página F cortava o botão em 360 px (18/12)

Promessa menor e espaços menores em telas estreitas.

## Operação

- **Tudo o que muda no ActiveCampaign precisa de autorização explícita.** Regra dada em 14/12. Os itens `GV27` foram criados com "pode criar" e o `VC0127` com "sim" (14/12). Em 15/12 o Lindomar interrompeu a leitura de contatos e pediu só o passo a passo para conferir à mão. Em 18/12 autorizou testes automáticos com leitura no ActiveCampaign.
- **Os 10 contatos de teste continuam no ActiveCampaign.** São os contatos "TESTE Meta A Lindomar" a "TESTE Meta K Lindomar", criados em 18/12 às 14h56. Não foram apagados porque apagar exige autorização. Os 10 eventos `Lead` desses testes foram enviados ao Pixel como eventos reais.
- **O Lindomar faz o deploy pelo console web da Hostinger.** O `scp` do PowerShell falhou em 14/12 e ele preferiu o console. A rotina é: zip no GitHub → `wget` → conferir `Length` → `unzip -o` → `chmod`.
- **O canvas é editado ao mesmo tempo pelo Lindomar.** Antes de cada envio, reler `project/canvas.json` e as pranchas. Duas vezes em 18/12 houve edição dele entre a leitura e o envio: às 15h45, o `canvas.json` dele foi substituído; às 16h12, as pranchas da Meta H. Os dois casos foram avisados a ele.
- **Mudança de plano no meio da semana:** a regra "botão na primeira dobra" (13h54) e a regra "texto antes do botão" (15h10) entraram em conflito em F e J em celular pequeno. O pacote 27 resolve as duas.
- **Particularidade do ambiente:** o canvas limita cada prancha a 8000 px de altura. A prancha K celular tem 8433 px e aparece cortada no canvas, mas a página publicada não é afetada.

## Métricas

| Métrica | Valor |
|---|---|
| Commits por dia | Não se aplica (sem git) |
| Pacotes gerados | Orgânica: `gv-pagina-nova` 1 a 9 (mais 2 pacotes iniciais de site). Meta: `gv-meta` 1 a 27. PrevFlix: 1. |
| Linhas alteradas | A conferir (sem git para contar) |
| Migrations | 0 |
| Estruturas novas no ActiveCampaign | 1 lista, 3 tags, 11 campos (107–117), 2 formulários |
| Teste local das 10 páginas Meta (`metatest.js`) | 20 de 20 execuções sem erro (10 páginas × celular e desktop), no build do pacote 27 |
| Teste real em produção (18/12, 14h56) | 10 de 10 páginas: envio, redirecionamento, Pixel `PageView` e `Lead`, contato no ActiveCampaign com lista, tags, página de origem e UTMs corretos; pesquisa completa na K |
| Teste da orgânica (`flowtest.js`) | OK no celular e no desktop (build do pacote 9) |
| Deploys | 4 confirmados (orgânica 14/12 e 15/12; Meta 18/12 às 14h42 e 16h14) |
| Produção hoje | Meta: `gv-meta-26.zip`. Orgânica: a conferir (último confirmado: `gv-pagina-nova-7.zip`) |

## Pendências e bloqueios

| Item | Severidade | Descrição |
|---|---|---|
| Página K com espaços para preencher | ALTA | 2 itens extras, bônus, 4 depoimentos, 2 respostas do FAQ e o link de suporte no WhatsApp. Não rodar anúncio na K antes disso. |
| Pacote 27 não instalado | ALTA | F e I no estilo novo e botão inteiro na primeira dobra em todos os tamanhos. |
| Afirmações a confirmar com o Victor | ALTA | "300 contratos/mês", "Maior Congresso", "+ de 50 mil alunos", Mentor IA. Aparecem nas copys e nos selos. |
| PrevFlix | MÉDIA | DNS, Nginx e certificado sem confirmação; 7 links "TROCAR"; capas provisórias. |
| Contatos de teste e eventos `Lead` de teste | MÉDIA | 10 contatos no ActiveCampaign e 10 eventos reais no Pixel. Apagar só com autorização. |
| Eventos no Gerenciador de Eventos da Meta | MÉDIA | Chegada do `Lead` não conferida no painel da Meta. |
| Orgânica com pacote 9 | MÉDIA | Instalação não confirmada; o Lindomar disse que a orgânica já está certa. |
| Contador retirado de J e I | Baixa | Seguiu os modelos; confirmar se era a intenção. |
| Descrição da lista no ActiveCampaign | Baixa | Ainda diz 19–21; só pode ser corrigida com autorização. |
| Herdadas | Baixa | Link de suporte não informado; pacote de transição (README, DEPLOY, handoff) desatualizado desde 15/12. |

## Notas para quem for continuar

- **O que sobe em seguida:** `gv-meta-27.zip` pela rotina abaixo. Para a PrevFlix, criar o registro A na Cloudflare e o server block do Nginx (comandos na conversa de 18/12, às 16h54).
- **Rotina de deploy:** subir o zip, sempre com nome novo, no repositório público `Lfn22/a-virada` e esperar 1 minuto. No console da VPS:
  - `wget -O /tmp/gv-meta.zip "https://github.com/Lfn22/a-virada/raw/main/<zip>"`
  - conferir o `Length`
  - `unzip -o /tmp/gv-meta.zip -d /var/www/`
  - `chmod -R a+rX /var/www/a-virada-inscricao-meta-* /var/www/a-virada-obrigado-meta /var/www/a-virada-meta-assets`
  - O pacote orgânico tem a pasta `a-virada-inscricao-org/` dentro.
- **Código:** `/home/claude/virada/app`. As copys ficam em `src/copy/copies.ts` (tipos em `types.ts`), os layouts em `src/pages/CapturePage.tsx` e `LongPage.tsx`, e os estilos em `src/styles/` (`secoes.css` acumula as regras por página, as últimas no fim do arquivo). Cópias de segurança de cada etapa estão em `/home/claude/virada/cut/*.antes-*`.
- **Build e testes:**
  - `npx tsc --noEmit`
  - `npm run build` (orgânica)
  - `npm run build:meta` (Meta)
  - Em `render/`: `node metatest.js a,b,d,e,f,g,h,i,j,k` (inscrição e redirecionamento) e `node flowtest.js` (orgânica).
  - Em `/tmp/`: `node /tmp/fold2.js <letras> shots` (posição do botão na primeira dobra).
  - Os erros 403 de `accounts.google.com` no proxy são ruído.
- **Canvas:**
  - Gerar as pranchas com `node render/gen-boards.js <letras>` e conferir com `node render/live.js <prancha> <largura>`.
  - Imagens novas precisam de upload no canvas e de uma entrada na tabela `BLOBS` de `gen-boards.js`, com os prefixos mais longos primeiro, e em `render/blobmap.json`.
  - Ajustar as alturas em `project/canvas.json`, mantendo a K celular em 8000.
  - Reler o canvas antes de enviar.
- **Armadilhas:**
  - Nunca alterar nem apagar nada no ActiveCampaign sem autorização.
  - Senhas e códigos são sempre digitados pelo Lindomar.
  - O GitHub demora alguns segundos para servir um arquivo novo, e baixar cedo demais grava uma página de erro com nome `.zip`.
  - O `sections.tsx` importa todas as fotos, então o pacote tem cerca de 2,5 MB, mas cada página só baixa as imagens que usa (270–390 KB com gzip no celular).
- **Worktrees e numeração de migrations:** não se aplica.
