import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import type { SourceConfig, SourceRecords } from "./search.types.js";

const currentFilePath = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFilePath);
const DATA_DIRECTORY = path.resolve(currentDirectory, "../../../data");

const SOURCES: SourceConfig[] = [
  {
    source: "sales_orders",
    label: "Pedidos de Venda",
    fileName: "sales_orders.json"
  },
  {
    source: "purchase_orders",
    label: "Pedidos de Compra",
    fileName: "purchase_orders.json"
  },
  {
    source: "materials",
    label: "Materiais",
    fileName: "materials.json"
  },
  {
    source: "equipments",
    label: "Equipamentos",
    fileName: "equipments.json"
  },
  {
    source: "workforce",
    label: "Mão de Obra",
    fileName: "workforce.json"
  }
];

async function readSource(config: SourceConfig): Promise<SourceRecords> {
  const filePath = path.join(DATA_DIRECTORY, config.fileName);
  const content = await readFile(filePath, "utf-8");
  const records = JSON.parse(content);

  if (!Array.isArray(records)) {
    throw new Error(`Invalid data format in ${config.fileName}`);
  }

  return {
    config,
    records
  };
}

export async function readAllSources(): Promise<SourceRecords[]> {
  return Promise.all(SOURCES.map(readSource));
}
