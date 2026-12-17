# MoradaSP — Busca de imóveis em São Paulo

Aplicação de busca de imóveis para **comprar ou alugar** na região de São Paulo, construída com React 18, TypeScript e Vite. Os dados são fictícios e locais (32 imóveis com coordenadas), servidos por um serviço mock com latência simulada via TanStack Query. Nenhuma chave de API é necessária.

![Tela inicial do MoradaSP com lista de imóveis e mapa](docs/screenshot.png)

## Funcionalidades

- **Grade de imóveis** com preço em reais, características (área, quartos, banheiros, vagas) e selos de venda/aluguel/destaque.
- **Filtros** por finalidade (comprar/alugar), tipo, faixa de preço, número de quartos, bairro, busca textual (sem diferenciar acentos) e ordenação — todos **sincronizados com os parâmetros da URL**, permitindo compartilhar a busca.
- **Mapa interativo** com [react-leaflet](https://react-leaflet.js.org/) e tiles do OpenStreetMap (sem chave), com marcadores de preço sincronizados com a lista (destaque ao passar o mouse e ajuste automático do enquadramento).
- **Página de detalhes** com galeria de fotos (carrossel com miniaturas), descrição, comodidades, custos (condomínio, IPTU, preço por m²), mapa de localização e imóveis semelhantes.
- **Favoritos** persistidos em `localStorage`.
- **Comparação** de até 3 imóveis lado a lado, com destaque para o melhor valor de cada linha.
- **Simulador de financiamento** comparando **SAC** e **Tabela Price**, com tabela de amortização completa, taxa mensal equivalente e renda mínima sugerida.
- **Formulário de contato** com validação (React Hook Form).
- **Skeletons de carregamento**, estados vazios e de erro, layout responsivo (alternância lista/mapa no mobile) e componentes acessíveis (labels, `aria-pressed`, regiões `aria-live`, link "pular para o conteúdo").

## Stack

- React 18 + TypeScript + Vite
- React Router 6
- TanStack Query 5
- react-leaflet 4 + Leaflet (OpenStreetMap)
- React Hook Form
- Vitest + Testing Library + jsdom 26
- ESLint 9+
- GitHub Actions

## Estrutura de pastas

```
src/
├── components/      # Cards, filtros, mapa, galeria, formulário, layout, skeletons
├── context/         # Favoritos e comparação (persistidos em localStorage)
├── data/            # Dados mock dos imóveis
├── hooks/           # Hooks do TanStack Query e de localStorage
├── pages/           # Início, detalhe, favoritos, comparação, financiamento, 404
├── services/        # Serviço mock com latência simulada
├── test/            # Setup do Vitest (mock do mapa) e helper de renderização
├── types/           # Tipos do domínio
└── utils/           # Filtros/URL, cálculos de financiamento, formatação BRL
```

## Como rodar

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm test          # testes unitários (Vitest, execução única)
npm run lint      # ESLint
npm run build     # build de produção
npm run preview   # serve o build de produção
```

## Testes

Os testes cobrem os cálculos de financiamento (SAC e Price), a lógica de filtros e sincronização com a URL, formatação, o serviço mock e componentes/fluxos (filtros, favoritos, comparação, galeria, formulário de contato e simulador). O mapa é substituído por um mock nos testes para não depender do Leaflet/jsdom.

## Observação

Projeto de portfólio. Os imóveis, preços e endereços são fictícios.
