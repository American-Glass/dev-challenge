import { describe, expect, it } from "vitest";
import { mapToSearchResult } from "./result.mapper.js";

describe("mapToSearchResult", () => {
  it("mapeia um registro de materials", () => {
    const result = mapToSearchResult("materials", {
      MaterialID: "MR2X1",
      MaterialName: "Mesa Retangular 2m x 1m"
    });

    expect(result).toEqual({
      id: "MR2X1",
      title: "Mesa Retangular 2m x 1m",
      description: "Material cadastrado no ERP.",
      source: "materials",
      metadata: {
        MaterialID: "MR2X1",
        MaterialName: "Mesa Retangular 2m x 1m"
      }
    });
  });

  it("mapeia um registro de sales_orders", () => {
    const result = mapToSearchResult("sales_orders", {
      SalesOrderID: 20450,
      DeliveryDate: "01/09/2018",
      Customer: "Toughzap",
      MaterialID: "MR2X1",
      MaterialName: "Mesa Retangular 2m x 1m",
      Quantity: 20,
      TotalValue: 2000
    });

    expect(result).toEqual({
      id: "20450",
      title: "Pedido de Venda 20450",
      description: "Venda de Mesa Retangular 2m x 1m para Toughzap.",
      source: "sales_orders",
      metadata: {
        Customer: "Toughzap",
        MaterialID: "MR2X1",
        MaterialName: "Mesa Retangular 2m x 1m",
        Quantity: 20,
        TotalValue: 2000,
        DeliveryDate: "01/09/2018"
      }
    });
  });

  it("mapeia um registro de workforce", () => {
    const result = mapToSearchResult("workforce", {
      WorkforceID: 1,
      Name: "Aline Velasques",
      Shift: "Turno A"
    });

    expect(result).toEqual({
      id: "1",
      title: "Aline Velasques",
      description: "Profissional de mão de obra cadastrado no ERP.",
      source: "workforce",
      metadata: {
        Shift: "Turno A"
      }
    });
  });
});
