# Conserta Fácil v2

Estrutura separada entre Landing Page e telas de usuários.

## Estrutura
- `index.html` — Landing page com seções (Home/Quem Somos/Serviços/Contato) e modais de Agendamento/Confirmação/Rastreamento.
- `styles.css` — Estilos compartilhados.
- `app.js` — (legado) Não é usado na nova estrutura, mantido apenas para referência.
- `js/common.js` — Utilitários compartilhados (dados demo, localStorage, helpers, modais).
- `js/landing.js` — Lógica da landing (agendar e rastrear chamados).
- `js/cliente.js` — Autenticação de cliente e dashboard.
- `js/staff.js` — Autenticação e dashboards de Técnico e Gestor.
- `pages/cliente.html` — Área do Cliente + dashboard + modais necessárias.
- `pages/staff.html` — Login Staff e dashboards de Técnico e Gestor + modais.

## Usuários de teste
- Técnico: `tecnico@consertafacil.com` / `senha123`
- Gestor: `gestor@consertafacil.com` / `senha123`
- Cliente: `cliente@email.com` / `senha123`

## Como usar
1. Abra `index.html` no navegador (duplo clique).
2. Para a Área do Cliente, clique no botão "Área do Cliente" no topo.
3. Para Staff (Técnico/Gestor), clique no botão "Login Staff".

A landing permite:
- Criar um agendamento (gera um código CF-YYYY-XXX)
- Rastrear um chamado pelo código

A Área do Cliente permite:
- Login/cadastro
- Visualização dos chamados, detalhes, aprovação/reprovação de orçamento, avaliação de serviço
- Novo agendamento (mesma experiência da landing)

O Staff permite:
- Técnico: métricas simples e listagem/visualização de chamados, envio de orçamento
- Gestor: visão geral, histórico e métricas

## Observações
- Os dados são persistidos via `localStorage`, então permanecem no navegador.
- Se algo ficar "estranho" após muitos testes, limpe o armazenamento do navegador (Local Storage) ou use uma janela anônima.
