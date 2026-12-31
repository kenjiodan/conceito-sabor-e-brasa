# Sabor & Brasa — Cozinha Contemporânea

Conceito demonstrativo de site para restaurante: cardápio interativo com filtro, pedido montado na página e reserva de mesa.

> **Conceito demonstrativo** — negócio fictício criado para o portfólio de
> [Daniel Kenji](https://instagram.com/devkenji.sites/) (Sites & Tráfego Pago).
> Nenhum agendamento, pedido ou reserva é enviado de verdade.

## Funcionalidades

- Cardápio com filtro por categoria (22 itens)
- Carrinho/pedido com quantidades e total
- Entrega ou retirada com taxa
- Reserva de mesa com validação
- Confirmação com código
- FAQ em acordeão
- Layout mobile-first, responsivo e com animações suaves ao rolar
- Sem dependências de framework: HTML, CSS e JavaScript puros

## Estrutura do projeto

```
.
├── index.html            # página principal (alvo da hospedagem)
├── 404.html              # página de erro
├── robots.txt
├── assets/
│   ├── css/
│   │   └── style.css     # estilos
│   ├── js/
│   │   └── main.js       # interações
│   └── img/
│       └── favicon.svg
└── docs/
    └── deploy.md         # como publicar
```

## Como rodar localmente

Abra o `index.html` no navegador ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

Publicado no **Cloudflare Pages** a partir deste repositório (`conceito-sabor-e-brasa`),
branch `main`, sem build command e output na raiz. Detalhes em
[`docs/deploy.md`](docs/deploy.md). Cada commit na `main` publica uma nova versão.
