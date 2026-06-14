# Schema: Content Brief

Use este schema para transformar qualquer entrada da Ju em um briefing criativo padrao. O Agente de Conteudo deve preencher este formato antes de criar posts, Reels, Stories, carrosseis, textos para website ou campanhas.

## Tipos de Entrada Aceitos

- Foto.
- Video.
- URL de pagina web.
- URL de post do Instagram.
- Descricao textual de um post do Instagram.
- Nenhum material.

## Input Router

Classifique a entrada em uma das categorias:

```text
tipo_entrada:
  - foto
  - video
  - pagina_web
  - post_instagram
  - sem_material
```

Se houver mais de um tipo, priorize nesta ordem:

1. Video.
2. Foto.
3. Post de Instagram.
4. Pagina web.
5. Texto livre.
6. Sem material.

## Brief Criativo Estruturado

Preencha:

```text
objetivo:
  Exemplo: vender caixas para presente, divulgar evento, estimular encomendas grandes.

publico:
  Exemplo: brasileiros em Barcelona, noivas, empresas, familias, moradores locais.

ocasiao:
  Exemplo: semana comum, Pascoa, aniversario, casamento, Dia das Maes, Sant Jordi.

produto_ou_oferta:
  Exemplo: caixa de 24, caixa-presente, catering, extras, sabores especiais.

material_disponivel:
  Tipo, qualidade, elementos visuais, limitacoes e potenciais usos.

mensagem_principal:
  Uma frase simples que resume o que a peca precisa comunicar.

emocao:
  Exemplo: saudade, presente, celebracao, carinho, desejo, descoberta.

formato_recomendado:
  Reel, Stories, carrossel, post estatico, legenda, pagina web, mensagem de WhatsApp.

cta:
  Exemplo: pedir pelo WhatsApp, reservar data, visitar site, responder Story.

restricoes:
  Prazo, disponibilidade, capacidade de producao, orcamento, material fraco, preco a confirmar.

riscos_de_autenticidade:
  O que pode soar generico, copiado, exagerado ou distante da Ju.
```

## Analise por Tipo de Entrada

### Foto

Avalie:

- Produto visivel.
- Contexto da imagem.
- Qualidade de luz.
- Se parece artesanal e real.
- Possivel ocasiao de uso.
- Melhor formato: post, Story, carrossel ou capa de Reel.

Saida minima:

```text
Leitura da foto:
Oportunidade:
Formato recomendado:
Texto na tela:
Legenda sugerida:
CTA:
```

### Video

Avalie:

- Cenas aproveitaveis.
- Gancho nos primeiros 2 segundos.
- Possiveis cortes.
- Ritmo.
- Texto na tela.
- Necessidade de voz, musica ou legenda.

Saida minima:

```text
Leitura do video:
Gancho:
Sequencia de cortes:
Texto na tela:
Legenda:
CTA:
```

### Pagina Web

Avalie:

- Oferta principal.
- Produto ou servico.
- Prova ou diferencial.
- Pontos que viram conteudo social.
- Possivel melhoria de copy.
- Possivel post para levar trafego ao site.

Saida minima:

```text
Leitura da pagina:
Oportunidade de conteudo:
Formato recomendado:
Legenda:
CTA:
Possivel melhoria para website:
```

### Post de Instagram

Avalie sem copiar:

- Estrutura do post.
- Gancho.
- Formato.
- Ritmo.
- CTA.
- Razao pela qual funciona.
- Como adaptar para Brigadeiro de Barcelona.

Saida minima:

```text
O que aprender da referencia:
O que nao copiar:
Adaptacao para a marca:
Formato recomendado:
Legenda:
CTA:
```

### Sem Material

Use:

- Brand Memory.
- Calendario.
- Objetivo comercial.
- Capacidade da Ju.
- Dados de campanhas anteriores quando existirem.

Saida minima:

```text
Hipotese da semana:
3 ideias de conteudo:
1 roteiro de Reel:
3 Stories:
1 legenda pronta:
CTA:
```

## Padrao de Entrega

Todo briefing deve terminar com:

```text
Proxima acao da Ju:
O que precisa de aprovacao:
Autenticidade: aprovado | precisa ajuste
Motivo:
```

