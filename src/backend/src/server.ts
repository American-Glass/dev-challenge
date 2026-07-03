import express from "express";
import { search } from "./search.service.js";

const port = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json());

app.get("/", (_request, response) => {
  response.json({
    service: "multisearch-api",
    health: "/api/health",
    search: "/api/search?q=mesa"
  });
});

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    service: "multisearch-api"
  });
});

app.get("/api/search", async (request, response) => {
  const query = typeof request.query.q === "string" ? request.query.q.trim() : "";

  if (!query) {
    return response.status(400).json({
      message: "Informe um termo de busca em q."
    });
  }

  try {
    const result = await search(query);
    return response.json(result);
  } catch {
    return response.status(500).json({
      message: "Erro interno ao processar a busca."
    });
  }
});

app.listen(port, () => {
  console.log(`MultiSearch API running on http://localhost:${port}`);
});
