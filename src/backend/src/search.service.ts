import { readAllSources } from "./json.repository.js";
import { mapToSearchResult } from "./result.mapper.js";
import type { RawRecord, SearchGroup, SearchResponse, SourceRecords } from "./search.types.js";
import { normalizeText } from "./normalize-text.js";

function recordMatchesQuery(record: RawRecord, sourceRecords: SourceRecords, normalizedQuery: string): boolean {
  const values = [
    sourceRecords.config.source,
    sourceRecords.config.label,
    ...Object.values(record)
  ];

  return values.some((value) => normalizeText(value).includes(normalizedQuery));
}

export async function search(query: string): Promise<SearchResponse> {
  const normalizedQuery = normalizeText(query);
  const sources = await readAllSources();

  const groups = sources.reduce<SearchGroup[]>((matchedGroups, sourceRecords) => {
    const results = sourceRecords.records
      .filter((record) => recordMatchesQuery(record, sourceRecords, normalizedQuery))
      .map((record) => mapToSearchResult(sourceRecords.config.source, record));

    if (results.length === 0) {
      return matchedGroups;
    }

    matchedGroups.push({
      source: sourceRecords.config.source,
      label: sourceRecords.config.label,
      total: results.length,
      results
    });

    return matchedGroups;
  }, []);

  const total = groups.reduce((count, group) => count + group.total, 0);

  return {
    query,
    total,
    groups
  };
}
