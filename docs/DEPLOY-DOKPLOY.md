# Deploy na VPS com Dokploy (Docker Compose)

## Arquivos de deploy

| Arquivo | Papel |
| --- | --- |
| `Dockerfile` | Build com Node 24 + Vite; o resultado é servido por Nginx 1.30 sem root, na porta **8080**. |
| `nginx/default.conf` | Cache por tipo de arquivo, gzip, cabeçalhos de segurança, `/healthz`, `/politica-de-privacidade` sem `.html` e 404 de verdade. |
| `docker-compose.yml` | Serviço `web`, sem porta publicada no host (o Traefik do Dokploy faz a ponte), healthcheck e rotação de logs. |
| `.dockerignore` | Deixa fora da imagem o que não é do build, inclusive o `.env` do repositório. |

## Passo a passo no Dokploy

1. **DNS:** registro `A` do domínio (e do `www`, se for usar) apontando para o IP da VPS.
2. **Criar o serviço:** no projeto, *Create Service* → *Compose*, tipo **Docker Compose**. O tipo *Stack* não faz build.
3. **Origem:** GitHub, repositório `wallison.prado-adv`, branch `main`, *Compose Path* `./docker-compose.yml`.
4. **Environment:**

   ```
   VITE_SITE_URL=https://seudominio.com.br
   ```

   Sem barra no final. O valor entra no build: canonical, `og:url`, JSON-LD, `robots.txt` e `sitemap.xml`. Se mudar, é preciso fazer um novo deploy. Sem essa variável o deploy para com o aviso "Defina VITE_SITE_URL na aba Environment do Dokploy".
5. **Domains → Add Domain:** *Service Name* `web`, *Host* com o domínio, *Path* `/`, *Container Port* **8080**, HTTPS ligado, certificado *Let's Encrypt*.
6. **Preview Compose:** antes do primeiro deploy, confira se o serviço `web` aparece com as labels `traefik.*` e com a rede `dokploy-network`, que o próprio Dokploy adiciona.
7. **Deploy.**
8. **Conferir:**
   - `https://seudominio.com.br/healthz` responde `ok`;
   - a página abre com HTTPS;
   - `robots.txt` e `sitemap.xml` mostram o domínio novo;
   - `/politica-de-privacidade.html` abre.
9. **Deploy automático (opcional):** ative o *Autodeploy* do serviço para publicar a cada push na `main`.

## Pontos de atenção

- **Vercel em paralelo:** a Vercel continua publicando a cada push na `main`, com o `VITE_SITE_URL` do `.env` do repositório. Depois que o domínio estiver na VPS, troque esse valor no `.env` para o domínio, ou desative o projeto na Vercel. Assim os dois endereços não se apresentam como oficiais.
- **Porta do domínio:** o container escuta na **8080**. Com 80 no campo *Container Port*, o site responde com erro de gateway.
- **Cache:** imagens, vídeo e fontes ficam 7 dias em cache. Ao trocar uma foto, use um nome de arquivo novo. HTML, `robots.txt` e `sitemap.xml` são revalidados a cada acesso. CSS e JS têm hash no nome e não precisam de cuidado.
- **Indisponibilidade no deploy:** cada deploy recria o container, e o site fica alguns segundos fora do ar. O Traefik só passa a enviar tráfego quando o healthcheck responde.
- **Cloudflare Web Analytics:** o script do Cloudflare está no HTML. Ao trocar de domínio, confira no painel do Cloudflare se o domínio novo está cadastrado.
- **Google Search Console:** o arquivo de verificação continua em `/googled9830128565921f0.html`.

## Testar a imagem localmente

```bash
VITE_SITE_URL=http://localhost:8088 docker compose build
docker run --rm -p 8088:8080 wallison-web
# abrir http://localhost:8088 e http://localhost:8088/healthz
```
