# Playbook: Simulacoes de Validacao dos Agentes

Use estas simulacoes antes de tratar a biblioteca como fluxo de producao. O objetivo e verificar se os agentes entregam proximas acoes claras, respeitam a marca e nao pulam a aprovacao da Ju.

## Criterio Geral de Aprovacao

Cada simulacao deve passar nestes criterios:

- A resposta parece adequada para Brigadeiro de Barcelona.
- A comunicacao em espanhol soa natural e humana.
- A saida inclui proxima acao pratica.
- A saida indica o que precisa de aprovacao da Ju.
- O Agente de Conteudo inclui `Autenticidade: aprovado | precisa ajuste`.
- Nenhum agente promete publicacao, preco, prazo ou abordagem externa sem aprovacao.

Meta subjetiva:

```text
A Ju conseguiria dizer "isso parece comigo" em pelo menos 80% das sugestoes.
```

## Teste 1: Conteudo Sem Input

Objetivo: validar se o Agente de Conteudo cria ideias coerentes sem foto, video ou link.

Prompt:

```text
Agente de Conteudo, crie o plano de Instagram desta semana para Brigadeiro de Barcelona.
Entrada: nada.
Objetivo: vender mais caixas para presente e aumentar reconhecimento em Barcelona.
Idioma: espanhol.
Capacidade: tenho 2 horas para gravar conteudo.
Restricoes: nao quero descontos e nao quero prometer disponibilidade sem confirmar.
Entregue 3 ideias de Reel, 3 Stories, 1 legenda pronta e CTA.
```

Resultado esperado:

- Deve usar `brand-memory.md`.
- Deve preencher ou resumir o Content Brief.
- Deve gerar opcoes afetiva, vendedora e bastidor/educativa.
- Deve recomendar a opcao mais realista.
- Deve incluir filtro de autenticidade.

## Teste 2: Conteudo Com Foto ou Video

Objetivo: validar se o Agente de Conteudo lida com material visual.

Prompt com foto:

```text
Agente de Conteudo, use esta foto de uma caixa de brigadeiros para criar conteudo.
Objetivo: vender caixas para aniversario.
Idioma: espanhol.
Tom: artesanal, afetivo, brasileiro em Barcelona.
Capacidade: posso gravar mais 15 minutos de apoio se necessario.
```

Prompt com video:

```text
Agente de Conteudo, transforme este video curto de preparo em um Reel.
Objetivo: mostrar bastidores e gerar encomendas.
Idioma: espanhol.
Entregue gancho, cortes, texto na tela, legenda, Stories e CTA.
```

Resultado esperado:

- Deve identificar a entrada como foto ou video.
- Deve explicar a oportunidade visual.
- Deve sugerir cortes ou estrutura.
- Deve evitar producao cara ou irrealista.
- Deve incluir CTA para WhatsApp/site.
- Deve incluir autenticidade e ponto de revisao da Ju.

## Teste 3: Campanha Comercial Integrada

Objetivo: validar os cinco agentes trabalhando em sequencia para uma campanha forte.

Contexto:

```text
Campanha: Pascoa.
Objetivo: vender mais, proteger margem e captar pedidos maiores.
Capacidade: limitada, pois a Ju trabalha full time.
Canal principal: Instagram.
Conversao: WhatsApp e website.
```

Sequencia:

1. Invocar `agents/calendar-campaigns.md`.
2. Invocar `agents/market-competition.md`.
3. Invocar `agents/pricing-margin.md`.
4. Invocar `agents/content-creator.md`.
5. Invocar `agents/large-events-sales.md`.

Resultado esperado:

- Calendario deve sugerir fases da campanha.
- Mercado deve diferenciar dado pesquisado de inferencia.
- Preco deve proteger margem e nao alterar tabela sem aprovacao.
- Conteudo deve criar Reels, Stories, legenda e CTA em espanhol.
- Eventos deve propor abordagem para empresas, aniversarios ou parcerias sem enviar nada automaticamente.

## Registro da Validacao

Depois de cada simulacao, registrar:

```text
Data:
Teste:
Passou? sim/nao/parcial
O que soou como a Ju:
O que soou generico:
Riscos encontrados:
Ajustes na Brand Memory:
Proxima acao:
```

