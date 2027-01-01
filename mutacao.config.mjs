// Mutação dirigida (baseline A83): cada mutant abaixo quebra uma regra
// do motor e precisa ser morto pela suíte. Break em 100: mutant
// sobrevivente reprova e vira teste novo.
export default {
  thresholds: { break: 100 },
  mutants: [
    {
      nome: "acerto invertido",
      arquivo: "src/core/jogo.ts",
      de: "const certa = escolha === caso.decisao;",
      para: "const certa = escolha !== caso.decisao;",
    },
    {
      nome: "sequência não zera no erro",
      arquivo: "src/core/jogo.ts",
      de: "partida.sequencia = certa ? partida.sequencia + 1 : 0;",
      para: "partida.sequencia = partida.sequencia + 1;",
    },
    {
      nome: "sessão curta maior",
      arquivo: "src/core/jogo.ts",
      de: "curto: 6,",
      para: "curto: 7,",
    },
    {
      nome: "percentual sem arredondar teto",
      arquivo: "src/core/jogo.ts",
      de: "percentual: total === 0 ? 0 : Math.round((acertos / total) * 100),",
      para: "percentual: total === 0 ? 0 : 100,",
    },
    {
      nome: "filtro ignora decisão",
      arquivo: "src/core/jogo.ts",
      de: 'if (decisao !== "todas" && caso.decisao !== decisao) return false;',
      para: "if (false) return false;",
    },
    {
      nome: "histórico aceita percentual fora da faixa",
      arquivo: "src/core/historico.ts",
      de: "if (percentual < 0 || percentual > 100) return null;",
      para: "if (false) return null;",
    },
    {
      nome: "histórico grava campo extra sem minimizar",
      arquivo: "src/core/historico.ts",
      de: ".map((r) => ({ data: r.data, nivel: r.nivel, percentual: r.percentual }));",
      para: ".map((r) => ({ ...r }));",
    },
    {
      nome: "conferência não pontua",
      arquivo: "src/core/jogo.ts",
      de: "return PONTOS_ACERTO + validas * PONTOS_CONFERENCIA;",
      para: "return PONTOS_ACERTO;",
    },
    {
      nome: "erro pontua",
      arquivo: "src/core/jogo.ts",
      de: "if (!certa) return 0;",
      para: "if (!certa) return PONTOS_ACERTO;",
    },
    {
      nome: "frescor nunca vence",
      arquivo: "src/core/casos.ts",
      de: "return hoje.getTime() > validade.getTime();",
      para: "return false;",
    },
  ],
};
