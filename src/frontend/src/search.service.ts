import type { SearchResponse } from "./search.types";

export async function searchApi(query: string): Promise<SearchResponse> {
  let response: Response;

  try {
    response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique se o backend está rodando.");
  }

  if (response.ok) {
    return (await response.json()) as SearchResponse;
  }

  if (response.status === 400) {
    throw new Error("Digite um termo para iniciar a busca.");
  }

  throw new Error("Não foi possível buscar os dados agora. Verifique se a API está rodando.");
}
