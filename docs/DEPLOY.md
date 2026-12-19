# Publicar as páginas

O servidor é a VPS `srv1209340` da Hostinger, com Nginx. Os arquivos ficam em `/var/www/`. A Cloudflare aponta `inscricao.victorcarvalhoadv.com.br` para a VPS.

A publicação é feita pelo console web da Hostinger, baixando o pacote do GitHub.

## 1. Subir o pacote no GitHub

Coloque o zip novo na raiz do repositório, com um número novo no nome, e apague o anterior (ele continua no histórico do git), e espere 1 minuto até o GitHub servir o arquivo.

## 2. Instalar na VPS

```bash
# Meta
wget -O /tmp/gv-meta.zip "https://github.com/Lfn22/a-virada/raw/main/gv-meta-NN.zip"
# Orgânica
wget -O /tmp/gv-org.zip "https://github.com/Lfn22/a-virada/raw/main/gv-pagina-nova-NN.zip"
```

Confira o `Length` do `wget`. Ele tem que ser igual ao tamanho do zip. Se der 404 ou um tamanho diferente, o GitHub ainda não liberou o arquivo: espere e baixe de novo. O `unzip` de uma página de erro falha com "End-of-central-directory signature not found".

```bash
unzip -o /tmp/gv-meta.zip -d /var/www/
unzip -o /tmp/gv-org.zip -d /var/www/
chmod -R a+rX /var/www/a-virada-inscricao-meta-* /var/www/a-virada-obrigado-meta /var/www/a-virada-meta-assets /var/www/a-virada-inscricao-org
```

## 3. Conferir

```bash
for p in a b d e f g h i j k; do echo -n "$p "; curl -s -o /dev/null -w "%{http_code}\n" https://inscricao.victorcarvalhoadv.com.br/a-virada-inscricao-meta-$p/; done
curl -s -o /dev/null -w "org %{http_code}\n" https://inscricao.victorcarvalhoadv.com.br/a-virada-inscricao-org/
grep -c 1026185269536852 /var/www/a-virada-inscricao-org/index.html /var/www/a-virada-inscricao-meta-a/index.html
```

O resultado esperado é:
- **Páginas:** todas com `200`.
- **Pixel na orgânica:** `0`.
- **Pixel na meta-a:** `1`.

Se o navegador ainda mostrar a versão antiga, limpe o cache na Cloudflare em **Caching → Configuration → Purge Everything**.

## Voltar uma versão

Os pacotes anteriores ficam no histórico do git. Para voltar, recupere o zip de um commit anterior e repita o passo 2 com ele.

## Configuração do Nginx (já feita em 18/12/2026)

- **Trecho das páginas da Meta:** `/etc/nginx/snippets/a-virada-meta.conf`, com o mesmo conteúdo de `deploy/nginx-a-virada-meta.conf`. Ele está incluído no bloco `server` de `/etc/nginx/sites-available/a-virada`.
- **Backup da configuração anterior:** `/root/a-virada.nginx.bak`.
- **Assets:** os arquivos de `/a-virada-meta-assets/` têm o hash no nome, então ficam em cache por 1 ano.
- **Páginas:** as páginas da Meta são servidas com `no-cache`.

Se a configuração precisar ser refeita:

```bash
cp deploy/nginx-a-virada-meta.conf /etc/nginx/snippets/a-virada-meta.conf   # (copiar o conteúdo pelo console)
nginx -t && systemctl reload nginx
```
