import { describe, expect, it } from "vitest";
import {
  adicionarRegistro,
  lerHistorico,
  serializarHistorico,
  validarRegistro,
  LIMITE_REGISTROS,
  type Registro,
} from "../src/core/historico";

const valido: Registro = {
  data: "2026-12-21T12:00:00.000Z",
  nivel: "completo",
  percentual: 75,
};

describe("histórico local", () => {
  it("valida registro bom e rejeita adulterado", () => {
    expect(validarRegistro(valido)).toEqual(valido);
    expect(validarRegistro(null)).toBeNull();
    expect(validarRegistro("texto")).toBeNull();
    expect(validarRegistro({ ...valido, percentual: 101 })).toBeNull();
    expect(validarRegistro({ ...valido, percentual: -1 })).toBeNull();
    expect(validarRegistro({ ...valido, percentual: 75.5 })).toBeNull();
    expect(validarRegistro({ ...valido, data: "ontem" })).toBeNull();
    expect(validarRegistro({ ...valido, nivel: 3 })).toBeNull();
  });

  it("lê vazio, lê bom e ignora ilegível com aviso", () => {
    expect(lerHistorico(null)).toEqual({ registros: [], erro: null });
    expect(lerHistorico(serializarHistorico([valido])).registros).toEqual([valido]);
    const quebrado = lerHistorico("{não é json");
    expect(quebrado.registros).toEqual([]);
    expect(quebrado.erro).toContain("ilegível");
    expect(lerHistorico('{"a":1}').erro).toContain("ilegível");
  });

  it("adiciona no topo, respeita limite e descarta inválido", () => {
    let registros: Registro[] = [];
    for (let i = 0; i < LIMITE_REGISTROS + 5; i += 1) {
      registros = adicionarRegistro(registros, valido);
    }
    expect(registros).toHaveLength(LIMITE_REGISTROS);
    expect(adicionarRegistro(registros, { ...valido, percentual: -1 })).toHaveLength(
      LIMITE_REGISTROS,
    );
  });
});

describe("minimização do histórico persistido", () => {
  it("serializa só data, nível e percentual, sem placar detalhado", () => {
    const comExtra = {
      ...valido,
      detalheCenaACena: "campo que nao pode ser gravado",
    } as Registro;
    const gravado = serializarHistorico([comExtra]);
    expect(JSON.parse(gravado)).toEqual([valido]);
    expect(gravado).not.toContain("detalheCenaACena");
    expect(Object.keys(JSON.parse(gravado)[0]).sort()).toEqual([
      "data",
      "nivel",
      "percentual",
    ]);
  });

  it("registro antigo com campos extras é lido minimizado e regravado limpo", () => {
    const antigo = JSON.stringify([
      {
        data: "2026-12-21T12:00:00.000Z",
        nivel: "curto",
        contagemDetalhada: 4,
        cenas: 6,
        percentual: 67,
      },
    ]);
    const lido = lerHistorico(antigo);
    expect(lido.registros).toEqual([
      { data: "2026-12-21T12:00:00.000Z", nivel: "curto", percentual: 67 },
    ]);
    expect(serializarHistorico(lido.registros)).not.toContain("contagemDetalhada");
  });
});
