# Deploy — Cloudflare Pages

Projeto: `conceito-sabor-e-brasa` · Endereço: `https://conceito-sabor-e-brasa.pages.dev`

## Configuração (uma vez)

1. Cloudflare → **Workers & Pages → Create application → Pages → Connect to Git**
2. Conectar o GitHub e selecionar o repositório `conceito-sabor-e-brasa`
3. Production branch: `main`
4. Framework preset: **None**
5. Build command: *(vazio)*
6. Build output directory: `/` (raiz — o `index.html` é o alvo)
7. **Save and Deploy**

## Atualizações

Qualquer commit na branch `main` gera um novo deploy automaticamente.
Não há etapa de build: os arquivos da raiz e de `assets/` são servidos como estão.
