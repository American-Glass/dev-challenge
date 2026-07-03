# MultiSearch

MultiSearch é um protótipo funcional para o AGP Developer Challenge. A aplicação permite buscar objetos de um ERP em diferentes fontes de dados, retornando os resultados normalizados e agrupados por tipo.

O frontend foi inicialmente preparado para simular a busca com um `data.json` local e, na versão final, passou a consultar a API REST do backend.

## Tecnologias

- React
- TypeScript
- Vite
- Node.js
- Express
- Bootstrap
- CSS

## Estrutura

```text
src/
  backend/
    src/
      controllers/
      mappers/
      repositories/
      routes/
      services/
      types/
      utils/
  frontend/
    public/
    src/
      components/
      services/
      styles/
      types/
  shared/
```

O backend lê os arquivos JSON originais da pasta `data` do desafio, sem mover ou modificar esses arquivos.

## Rodando o Backend

```bash
cd src/backend
npm install
npm run dev
```

Por padrão, a API roda em:

```text
http://localhost:3000
```

## Rodando o Frontend

```bash
cd src/frontend
npm install
npm run dev
```

Por padrão, o Vite roda em:

```text
http://localhost:5173
```

O frontend chama o backend pelo caminho `/api`, usando o proxy configurado no Vite.

## Endpoints

```http
GET /api/health
GET /api/search?q=mesa
```

## Exemplos de Busca

- `mesa`
- `pedido`
- `fornecedor`
- `mao de obra`

## Fluxo Da Aplicação

1. O usuário digita um termo no frontend.
2. O frontend chama `GET /api/search?q=<termo>`.
3. O backend lê os JSONs originais da pasta `data`.
4. O backend busca o termo em todas as propriedades dos objetos.
5. A busca ignora maiúsculas, minúsculas e acentos.
6. O backend normaliza os resultados.
7. A API retorna os dados agrupados por tipo.
8. O frontend renderiza os grupos e os resultados encontrados.

## Decisões Técnicas

- Frontend e backend foram separados para manter responsabilidades claras.
- O backend foi organizado em camadas simples: routes, controllers, services, repositories, mappers e utils.
- Os dados são normalizados antes de serem enviados ao frontend.
- A busca é case-insensitive e ignora acentos.
- O frontend começou com leitura simulada de `data.json` e depois foi integrado à API.
- O proxy do Vite permite que o frontend chame `/api` sem configurar CORS nesta etapa.

## Funcionalidades Implementadas

- API de health check.
- API de busca em múltiplos arquivos JSON.
- Busca em todas as propriedades dos objetos originais.
- Resultados agrupados por tipo de fonte.
- Normalização de resultados para o frontend.
- Interface React integrada ao backend.
- Estados de tela para início, loading, erro, busca vazia, nenhum resultado e resultados encontrados.
- Layout responsivo com Bootstrap e CSS próprio.

## Melhorias Futuras

- Testes automatizados.
- Paginação, caso o volume de dados cresça.
- Filtros por categoria.
- Cache, se houver necessidade.
- Consolidação do contrato compartilhado em uma única fonte de tipos.

## Escopo

- Não foi usado banco de dados porque o desafio pediu leitura a partir de arquivos JSON.
- Não foi criada autenticação porque não fazia parte do escopo.
- Não foram adicionadas bibliotecas de busca porque a busca simples atende ao protótipo.
