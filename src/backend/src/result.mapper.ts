import type { DataSource, RawRecord, SearchMetadataValue, SearchResult } from "./search.types.js";

function metadataFromRecord(
  record: RawRecord,
  keys: string[]
): Record<string, SearchMetadataValue> {
  return keys.reduce<Record<string, SearchMetadataValue>>((metadata, key) => {
    const value = record[key];

    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null
    ) {
      metadata[key] = value;
    }

    return metadata;
  }, {});
}

function valueToString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value);
}

export function mapToSearchResult(source: DataSource, record: RawRecord): SearchResult {
  switch (source) {
    case "equipments":
      return {
        id: valueToString(record.EquipmentID),
        title: valueToString(record.EquipmentName),
        description: "Equipamento cadastrado no ERP.",
        source,
        metadata: metadataFromRecord(record, ["EquipmentID", "EquipmentName"])
      };

    case "materials":
      return {
        id: valueToString(record.MaterialID),
        title: valueToString(record.MaterialName),
        description: "Material cadastrado no ERP.",
        source,
        metadata: metadataFromRecord(record, ["MaterialID", "MaterialName"])
      };

    case "purchase_orders":
      return {
        id: valueToString(record.PurchaseOrderID),
        title: `Pedido de Compra ${valueToString(record.PurchaseOrderID)}`,
        description: `Compra de ${valueToString(record.MaterialName)} com ${valueToString(record.Supplier)}.`,
        source,
        metadata: metadataFromRecord(record, [
          "Supplier",
          "MaterialID",
          "MaterialName",
          "Quantity",
          "TotalCost",
          "DeliveryDate"
        ])
      };

    case "sales_orders":
      return {
        id: valueToString(record.SalesOrderID),
        title: `Pedido de Venda ${valueToString(record.SalesOrderID)}`,
        description: `Venda de ${valueToString(record.MaterialName)} para ${valueToString(record.Customer)}.`,
        source,
        metadata: metadataFromRecord(record, [
          "Customer",
          "MaterialID",
          "MaterialName",
          "Quantity",
          "TotalValue",
          "DeliveryDate"
        ])
      };

    case "workforce":
      return {
        id: valueToString(record.WorkforceID),
        title: valueToString(record.Name),
        description: "Profissional de mão de obra cadastrado no ERP.",
        source,
        metadata: metadataFromRecord(record, ["Shift"])
      };
  }
}
