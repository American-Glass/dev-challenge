export type SearchResult = {
  id: string;
  title: string;
  description: string;
  source: string;
  metadata: Record<string, string | number | boolean | null>;
};

export type SearchGroup = {
  source: string;
  label: string;
  total: number;
  results: SearchResult[];
};

export type SearchResponse = {
  query: string;
  total: number;
  groups: SearchGroup[];
};
