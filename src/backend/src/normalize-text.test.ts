import { describe, expect, it } from "vitest";
import { normalizeText } from "./normalize-text.js";

describe("normalizeText", () => {
  it("converte texto para minusculas", () => {
    expect(normalizeText("MESA")).toBe("mesa");
  });

  it("remove acentos", () => {
    expect(normalizeText("mão de obra")).toBe("mao de obra");
  });

  it("remove espacos no comeco e no fim", () => {
    expect(normalizeText("  mesa  ")).toBe("mesa");
  });

  it("retorna string vazia para null e undefined", () => {
    expect(normalizeText(null)).toBe("");
    expect(normalizeText(undefined)).toBe("");
  });

  it("converte numeros e booleanos para string", () => {
    expect(normalizeText(123)).toBe("123");
    expect(normalizeText(true)).toBe("true");
  });
});
