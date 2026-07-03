import { describe, expect, it } from "vitest";
import { search } from "./search.service.js";

describe("search", () => {
  it("busca por um termo existente retorna total maior que zero", async () => {
    const result = await search("mesa");

    expect(result.total).toBeGreaterThan(0);
    expect(result.groups.length).toBeGreaterThan(0);
  });

  it("busca e case-insensitive", async () => {
    const lowerCaseResult = await search("mesa");
    const upperCaseResult = await search("MESA");

    expect(upperCaseResult.total).toBe(lowerCaseResult.total);
  });

  it("busca e accent-insensitive", async () => {
    const accentResult = await search("mão de obra");
    const noAccentResult = await search("mao de obra");

    expect(noAccentResult.total).toBe(accentResult.total);
  });

  it("busca por termo inexistente retorna total zero e nenhum grupo", async () => {
    const result = await search("termo-inexistente-xyz");

    expect(result.total).toBe(0);
    expect(result.groups).toEqual([]);
  });
});
