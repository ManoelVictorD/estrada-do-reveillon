// Histórico local de partidas: só neste navegador, sem conta e sem rede.
// Minimização por desenho (correção do alerta de code scanning de
// 31/12/2026): o registro persistido guarda apenas data, nível da
// sessão e percentual final. O placar detalhado da partida, com a
// contagem cena a cena, vive só na memória da tela de encerramento e
// nunca é gravado no armazenamento local. A leitura valida tudo: dado
// adulterado ou antigo vira lista vazia com aviso, nunca quebra a tela,
// e campo estranho ou de formato antigo é descartado na leitura, sem
// voltar para o armazenamento na próxima gravação.

export interface Registro {
  data: string;
  nivel: string;
  percentual: number;
}

export const CHAVE_HISTORICO = "estrada-do-reveillon:historico:v1";
export const LIMITE_REGISTROS = 20;

export function validarRegistro(valor: unknown): Registro | null {
  if (typeof valor !== "object" || valor === null) return null;
  const r = valor as Record<string, unknown>;
  if (typeof r.data !== "string" || Number.isNaN(Date.parse(r.data))) return null;
  if (typeof r.nivel !== "string" || r.nivel.length > 40) return null;
  if (!Number.isInteger(r.percentual)) return null;
  const percentual = r.percentual as number;
  if (percentual < 0 || percentual > 100) return null;
  // Só os três campos minimizados atravessam: qualquer campo extra do
  // objeto lido, inclusive contagem detalhada de formato antigo, fica
  // fora do registro e fora da próxima gravação.
  return { data: r.data, nivel: r.nivel, percentual };
}

export function lerHistorico(bruto: string | null): {
  registros: Registro[];
  erro: string | null;
} {
  if (!bruto) return { registros: [], erro: null };
  try {
    const parsed: unknown = JSON.parse(bruto);
    if (!Array.isArray(parsed)) {
      return { registros: [], erro: "O histórico salvo estava ilegível e foi ignorado." };
    }
    const registros = parsed
      .map(validarRegistro)
      .filter((r): r is Registro => r !== null)
      .slice(0, LIMITE_REGISTROS);
    return { registros, erro: null };
  } catch {
    return { registros: [], erro: "O histórico salvo estava ilegível e foi ignorado." };
  }
}

export function adicionarRegistro(
  registros: readonly Registro[],
  novo: Registro,
): Registro[] {
  const valido = validarRegistro(novo);
  if (!valido) return [...registros];
  return [valido, ...registros].slice(0, LIMITE_REGISTROS);
}

export function serializarHistorico(registros: readonly Registro[]): string {
  // Serialização explícita campo a campo: mesmo que um objeto em
  // memória carregue campo extra, só data, nível e percentual são
  // gravados no armazenamento local.
  const minimizados = registros
    .slice(0, LIMITE_REGISTROS)
    .map((r) => ({ data: r.data, nivel: r.nivel, percentual: r.percentual }));
  return JSON.stringify(minimizados);
}
