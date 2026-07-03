export type SearchMetadataValue = string | number | boolean | null;

export type SearchResult = {
  id: string;
  title: string;
  description: string;
  source: string;
  metadata: Record<string, SearchMetadataValue>;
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

export type DataSource = "equipments" | "materials" | "purchase_orders" | "sales_orders" | "workforce";

export type SourceConfig = {
  source: DataSource;
  label: string;
  fileName: string;
};

export type RawRecord = Record<string, unknown>;

export type SourceRecords = {
  config: SourceConfig;
  records: RawRecord[];
};
