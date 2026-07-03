import type { FormEvent } from "react";
import { useState } from "react";
import { searchApi } from "./search.service";
import type { SearchGroup, SearchResponse, SearchResult } from "./search.types";

const GROUPS: Array<Pick<SearchGroup, "source" | "label">> = [
  { source: "sales_orders", label: "Pedidos de Venda" },
  { source: "purchase_orders", label: "Pedidos de Compra" },
  { source: "materials", label: "Produtos" },
  { source: "equipments", label: "Equipamentos" },
  { source: "workforce", label: "Mão de obra" }
];

type SearchBoxProps = {
  value: string;
  loading: boolean;
  onChange: (value: string) => void;
  onSearch: () => void;
};

function SearchBox({ value, loading, onChange, onSearch }: SearchBoxProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className="search-box" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="search-term">
        Termo de busca
      </label>
      <div className="search-control">
        <input
          id="search-term"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Mesa Ret"
        />
        <button type="submit" disabled={loading} aria-label="Buscar">
          <span className="search-icon" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

function LoadingState() {
  return (
    <div className="status-panel" role="status" aria-live="polite">
      <div className="spinner-border spinner-border-sm" aria-hidden="true" />
      <p>buscando resultados...</p>
    </div>
  );
}

type EmptyStateProps = {
  title: string;
  description: string;
};

function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="status-panel">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

type ErrorStateProps = {
  message: string;
};

function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="status-panel status-panel-error" role="alert">
      <p>{message}</p>
    </div>
  );
}

function metadataValue(result: SearchResult, keys: string[]): string {
  const entry = keys.find((key) => result.metadata[key] !== undefined && result.metadata[key] !== null);

  if (!entry) {
    return "";
  }

  return String(result.metadata[entry]);
}

function getDisplayName(result: SearchResult): string {
  const sourceFields: Record<string, string[]> = {
    equipments: ["EquipmentName"],
    materials: ["MaterialName"],
    purchase_orders: ["MaterialName", "material"],
    sales_orders: ["MaterialName", "material"],
    workforce: ["Name", "responsavel"]
  };

  return metadataValue(result, sourceFields[result.source] ?? []) || result.title;
}

function getDetail(result: SearchResult): string {
  if (result.source === "purchase_orders" || result.source === "sales_orders") {
    const quantity = metadataValue(result, ["Quantity", "quantidade"]);

    return quantity ? `Qtd: ${quantity} pç` : "";
  }

  if (result.source === "workforce") {
    return metadataValue(result, ["Shift", "turno"]);
  }

  return "";
}

type ResultItemProps = {
  result: SearchResult;
};

function ResultItem({ result }: ResultItemProps) {
  const detail = getDetail(result);

  return (
    <article className="result-item" title={result.description}>
      <a className="result-id" href={`#${result.id}`} onClick={(event) => event.preventDefault()}>
        #{result.id}
      </a>
      <span className="result-name">{getDisplayName(result)}</span>
      {detail && <span className="result-detail">{detail}</span>}
    </article>
  );
}

type ResultGroupProps = {
  group: SearchGroup;
};

function ResultGroup({ group }: ResultGroupProps) {
  const countLabel =
    group.total === 0
      ? "nenhum item encontrado"
      : `${group.total} ${group.total === 1 ? "item encontrado" : "itens encontrados"}`;

  return (
    <section className="result-group" aria-labelledby={`group-${group.source}`}>
      <div className="group-heading">
        <h2 id={`group-${group.source}`}>{group.label}</h2>
        <span>{countLabel}</span>
      </div>

      <div className="result-list">
        {group.results.length === 0 ? (
          <p className="empty-group">nenhum item encontrado</p>
        ) : (
          group.results.map((result) => (
            <ResultItem key={`${group.source}-${result.id}`} result={result} />
          ))
        )}
      </div>
    </section>
  );
}

export function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [emptySearchMessage, setEmptySearchMessage] = useState("");

  async function handleSearch() {
    const trimmedTerm = searchTerm.trim();

    setError("");
    setEmptySearchMessage("");

    if (!trimmedTerm) {
      setResult(null);
      setEmptySearchMessage("Digite um termo para iniciar a busca.");
      return;
    }

    try {
      setLoading(true);
      const searchResult = await searchApi(trimmedTerm);
      setResult(searchResult);
    } catch (error) {
      setResult(null);
      setError(error instanceof Error ? error.message : "Ocorreu um erro ao buscar os dados.");
    } finally {
      setLoading(false);
    }
  }

  const hasResults = result !== null && result.total > 0;
  const hasNoResults = result !== null && result.total === 0;
  const displayGroups =
    result?.groups === undefined
      ? []
      : GROUPS.map((group) => {
          const matchedGroup = result.groups.find((item) => item.source === group.source);

          return (
            matchedGroup ?? {
              source: group.source,
              label: group.label,
              total: 0,
              results: []
            }
          );
        });

  return (
    <main className="app-shell">
      <section className="search-panel" aria-label="MultiSearch">
        <div className="content-column">
          <div className="brand-lockup">
            <img src="/logo_multisearch.png" alt="MultiSearch" />
          </div>

          <SearchBox
            value={searchTerm}
            loading={loading}
            onChange={setSearchTerm}
            onSearch={handleSearch}
          />

          <div className="results-area" aria-live="polite">
            {loading && <LoadingState />}

            {!loading && error && <ErrorState message={error} />}

            {!loading && !error && emptySearchMessage && (
              <EmptyState title="Busca vazia" description={emptySearchMessage} />
            )}

            {!loading && !error && !emptySearchMessage && result === null && (
              <EmptyState
                title="Faça uma busca"
                description="Experimente: mesa, pedido, fornecedor ou mao de obra."
              />
            )}

            {!loading && !error && hasNoResults && (
              <EmptyState
                title="Nenhum resultado encontrado"
                description={`Não encontramos registros para "${result.query}".`}
              />
            )}

            {!loading && !error && hasResults && (
              <>
                <p className="results-summary">Foram encontrados {result.total} resultados:</p>

                <div className="group-list">
                  {displayGroups.map((group) => (
                    <ResultGroup key={group.source} group={group} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
