# Brigadeiro de Barcelona: Marketing Agents

Biblioteca local de agentes para apoiar a Ju na estrategia de marketing da Brigadeiro de Barcelona.

Esta v1 nao automatiza publicacoes nem muda precos sozinha. Ela organiza prompts, memoria de marca, rituais e formatos de briefing para que agentes ajudem a planejar, criar conteudo, analisar mercado, proteger margem e buscar pedidos maiores.

## Arquivos Principais

- `brand-memory.md`: memoria da marca e regras de autenticidade.
- `schemas/content-brief.md`: formato padrao para transformar foto, video, link, post ou nenhum material em briefing criativo.
- `agents/calendar-campaigns.md`: oportunidades semanais e campanhas.
- `agents/content-creator.md`: criacao de conteudo para Instagram e canais auxiliares.
- `agents/pricing-margin.md`: preco, margem, sabores e testes de reajuste.
- `agents/market-competition.md`: concorrencia, tendencias e oportunidades de mercado.
- `agents/large-events-sales.md`: eventos grandes, parcerias e mensagens comerciais.
- `playbooks/weekly-marketing-ritual.md`: rotina semanal para usar os agentes.
- `playbooks/simulation-tests.md`: simulacoes para validar a v1 antes de usar em producao.

## Arquitetura

```mermaid
flowchart TD
    Ju["Ju aprova decisoes e da feedback"]

    Brand["brand-memory.md"]
    Inputs["Entradas opcionais: foto, video, link, post Instagram ou nada"]

    Calendar["Agente de Calendario e Campanhas"]
    Content["Agente de Conteudo Instagram"]
    Pricing["Agente de Preco e Margem"]
    Market["Agente de Concorrencia e Mercado"]
    Events["Agente de Eventos Grandes"]

    Router["Input Router"]
    Brief["Content Brief"]
    Authenticity["Filtro de Autenticidade"]

    Inputs --> Router
    Router --> Brief
    Brand --> Calendar
    Brand --> Content
    Brand --> Pricing
    Brand --> Market
    Brand --> Events

    Calendar --> Content
    Market --> Pricing
    Pricing --> Content
    Pricing --> Events
    Market --> Events

    Brief --> Content
    Content --> Authenticity
    Authenticity --> Ju

    Calendar --> Ju
    Pricing --> Ju
    Market --> Ju
    Events --> Ju

    Ju --> Actions["Acoes aprovadas: Instagram, WhatsApp, website, parceiros e eventos"]
```

## Como Comecar

1. Leia `brand-memory.md`.
2. Rode o ritual de segunda-feira em `playbooks/weekly-marketing-ritual.md`.
3. Use `agents/content-creator.md` para transformar materiais da Ju em conteudo.
4. Use `agents/pricing-margin.md` e `agents/market-competition.md` mensalmente.
5. Use `agents/large-events-sales.md` sempre que quiser buscar eventos maiores.
6. Rode as simulacoes em `playbooks/simulation-tests.md` antes de tratar as sugestoes como fluxo de producao.

## Regra Central

A Ju aprova antes de publicar, mudar preco ou falar com parceiros/clientes em nome da marca.
