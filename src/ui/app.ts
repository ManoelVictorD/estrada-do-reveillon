// Interface do jogo: saída do Réveillon vista do acostamento. Placa lateral com a marca e o menu de trechos, pórtico como objeto
// central, cena impressa no roteiro serrilhado que sai da estrada,
// conferências marcáveis no papel e decisão nas três teclas físicas.
// Acessível por teclado e toque. Estados: carregando (no HTML),
// início, jogando, retorno, pausa, fim, vazio (busca e histórico) e
// erro (histórico ilegível, com recuperação).

import { CASOS, FONTE, ROTULOS, type Decisao } from "../core/casos";
import {
  avancar,
  casoAtual,
  criarPartida,
  filtrarCasos,
  patente,
  placar,
  responder,
  veredito,
  type Nivel,
  type Partida,
} from "../core/jogo";
import {
  adicionarRegistro,
  CHAVE_HISTORICO,
  lerHistorico,
  serializarHistorico,
  type Registro,
} from "../core/historico";
import { botao, el, limpar } from "./dom";

type Secao = "jogar" | "casos" | "historico";
type Fase = "inicio" | "jogando" | "retorno" | "pausa" | "fim";

const DECISOES: Decisao[] = ["sair", "esperar", "replanejar"];
const CONFERENCIAS = [
  "Conferi o horário planejado",
  "Conferi a janela da estrada",
  "Condutor descansado e sem álcool",
] as const;
const DICAS: Record<Decisao, string> = {
  sair: "Horário, janela e condutor conferidos: saída segura, boa viagem.",
  esperar: "O momento pede pausa: espere o pico, descanse ou deixe o tempo melhorar.",
  replanejar: "Do jeito que está, a viagem está errada: replaneje antes de sair.",
};
const TURNOS: { nivel: Nivel; nome: string; detalhe: string }[] = [
  { nivel: "curto", nome: "Sessão curta · 6 cenas", detalhe: "Um giro rápido pela estrada" },
  { nivel: "completo", nome: "Sessão completa · 12 cenas", detalhe: "A viagem inteira, com patente" },
  { nivel: "treino", nome: "Treino livre · 18 cenas, sem placar salvo", detalhe: "Todas as cenas, sem registro" },
];

function iconeEstrada(): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 48 64");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "marca-icone");
  const formas: [string, Record<string, string>][] = [
    ["path", { d: "M18 60 L23 18 H25 L30 60 Z", class: "marca-icone-pista" }],
    ["rect", { x: "5", y: "4", width: "38", height: "13", rx: "2", class: "marca-icone-placa" }],
    ["rect", { x: "9", y: "8", width: "18", height: "3", rx: "1.5", class: "marca-icone-janela" }],
    ["rect", { x: "23.2", y: "24", width: "1.6", height: "6", class: "marca-icone-faixa" }],
    ["rect", { x: "23", y: "36", width: "2", height: "8", class: "marca-icone-faixa" }],
    ["rect", { x: "22.7", y: "50", width: "2.6", height: "10", class: "marca-icone-faixa" }],
  ];
  for (const [tag, atributos] of formas) {
    const forma = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [nome, valor] of Object.entries(atributos)) forma.setAttribute(nome, valor);
    svg.append(forma);
  }
  return svg;
}

export function montarApp(raiz: HTMLElement): void {
  let secao: Secao = "jogar";
  let fase: Fase = "inicio";
  let partida: Partida | null = null;
  let ultimoRetorno: { certa: boolean; decisaoCerta: Decisao; pontos: number } | null = null;
  let conferencias = [false, false, false];
  let busca = "";
  let filtro: Decisao | "todas" = "todas";
  let avisoHistorico: string | null = null;

  raiz.dataset.estado = "pronto";
  raiz.setAttribute("aria-busy", "false");
  limpar(raiz);

  // Placa lateral: marca, carimbo, menu de trechos e fonte. Sem
  // caixa de herói: a pista é o palco, a placa lateral só orienta.
  const placaLateral = el("aside", "placa-lateral");
  const marca = el("div", "marca");
  marca.append(
    iconeEstrada(),
    el("p", "marca-trecho", "Treino de estrada · saída do Réveillon"),
  );
  const titulo = el("h1", "marca-nome", "Estrada do Réveillon");
  const chamada = el(
    "p",
    "marca-chamada",
    "A decisão acontece antes de sair de casa. Em cada cena, confira horário, janela da estrada e condutor, e decida: pode sair, espere e descanse ou replaneje a viagem.",
  );
  const carimbo = el("p", "carimbo-sem-senha", "Sem pressa de verdade");

  const menuTrechos = el("nav", "menu-trechos");
  menuTrechos.setAttribute("aria-label", "Seções do jogo");
  const botoesSecao = new Map<Secao, HTMLButtonElement>();
  const secoes: [Secao, string, string][] = [
    ["jogar", "01", "Jogar"],
    ["casos", "02", "Cenas e fonte"],
    ["historico", "03", "Meu histórico"],
  ];
  for (const [id, numero, rotulo] of secoes) {
    const b = botao("menu-trecho", "", () => {
      secao = id;
      desenhar();
    });
    b.append(el("span", "menu-numero", numero), el("span", "menu-rotulo", rotulo));
    botoesSecao.set(id, b);
    menuTrechos.append(b);
  }

  const fonte = el(
    "p",
    "placa-fonte",
    `Fonte: ${FONTE.nome}, ${FONTE.data}: pico de saída e restrição de caminhão em pista simples. Cenas de treino em linguagem simples.`,
  );
  const rodape = el("footer", "placa-rodape");
  rodape.append(
    el(
      "p",
      "",
      "Treino didático, 100% local: nenhuma resposta sai deste navegador. Na dúvida real, espere, descanse e replaneje: chegar depois é chegar.",
    ),
  );
  placaLateral.append(marca, titulo, chamada, carimbo, menuTrechos, fonte, rodape);

  const palco = el("main", "palco");
  palco.id = "conteudo";
  palco.tabIndex = -1;

  raiz.append(placaLateral, palco);

  function lerRegistros(): Registro[] {
    try {
      const lido = lerHistorico(window.localStorage.getItem(CHAVE_HISTORICO));
      avisoHistorico = lido.erro;
      return lido.registros;
    } catch {
      avisoHistorico = "O navegador bloqueou o histórico local.";
      return [];
    }
  }

  function salvarRegistro(registro: Registro): void {
    try {
      const atual = lerRegistros();
      window.localStorage.setItem(
        CHAVE_HISTORICO,
        serializarHistorico(adicionarRegistro(atual, registro)),
      );
    } catch {
      avisoHistorico = "Não foi possível salvar o histórico neste navegador.";
    }
  }

  function comecar(nivel: Nivel): void {
    partida = criarPartida(nivel, Date.now() % 2147483647);
    fase = "jogando";
    ultimoRetorno = null;
    conferencias = [false, false, false];
    desenhar();
  }

  function decidir(decisao: Decisao): void {
    if (!partida || fase !== "jogando") return;
    const feitas = conferencias.filter(Boolean).length;
    const retorno = responder(partida, decisao, feitas);
    ultimoRetorno = {
      certa: retorno.certa,
      decisaoCerta: retorno.decisaoCerta,
      pontos: retorno.pontos,
    };
    fase = "retorno";
    desenhar();
  }

  function proximo(): void {
    if (!partida) return;
    conferencias = [false, false, false];
    if (avancar(partida)) {
      fase = "jogando";
    } else {
      fase = "fim";
      const p = placar(partida);
      if (partida.nivel !== "treino") {
        // Minimização: só o percentual final entra no histórico
        // persistido. O placar detalhado fica na tela de encerramento.
        salvarRegistro({
          data: new Date().toISOString(),
          nivel: partida.nivel,
          percentual: p.percentual,
        });
      }
    }
    desenhar();
  }

  // Pórtico desenhado: placa verde, faixa amarela e marcos da pista. Na
  // cena, a tela mostra o janela; no início, as três decisões.
  function portico(linhasTela: { rotulo: string; valor: string }[]): HTMLElement {
    const corpo = el("div", "portico");
    const tela = el("div", "portico-placa");
    for (const linha of linhasTela) {
      const item = el("p", "portico-linha");
      item.append(el("span", "portico-rotulo", linha.rotulo), el("strong", "portico-valor", linha.valor));
      tela.append(item);
    }
    const faixas = el("div", "portico-faixas");
    faixas.setAttribute("aria-hidden", "true");
    for (let marco = 0; marco < 6; marco += 1) {
      faixas.append(el("span", "portico-faixa", ""));
    }
    const faixa = el("div", "portico-base");
    faixa.setAttribute("aria-hidden", "true");
    faixa.append(
      el("span", "portico-sinal portico-sinal-sair"),
      el("span", "portico-sinal portico-sinal-esperar"),
      el("span", "portico-sinal portico-sinal-replanejar"),
    );
    corpo.append(tela, faixas, faixa);
    return corpo;
  }

  function desenharInicio(): void {
    const pista = el("section", "pista");
    const colunaPortico = el("div", "pista-portico");
    const roteiro = el("article", "roteiro roteiro-inicio");
    roteiro.append(
      el("p", "roteiro-cabeca", "Roteiro do treino · saída do Réveillon"),
      el("h2", "roteiro-titulo", "Como funciona o treino de estrada"),
      el(
        "p",
        "roteiro-texto",
        "Cada cena coloca você diante da saída da viagem: pico, restrição, cansaço ou festa. Marque as conferências que fez (horário, janela e condutor valem pontos), decida e leia o sinal explicado em linguagem simples.",
      ),
    );
    const linhas = el("ul", "roteiro-linhas");
    for (const decisao of DECISOES) {
      const item = el("li", `roteiro-linha roteiro-linha-${decisao}`);
      item.append(el("strong", "", ROTULOS[decisao]), el("span", "", DICAS[decisao]));
      linhas.append(item);
    }
    roteiro.append(linhas, el("p", "roteiro-pe", "Confira horário, janela e condutor antes de decidir."));
    colunaPortico.append(
      roteiro,
      portico(
        DECISOES.map((decisao, indice) => ({
          rotulo: `Placa ${indice + 1}`,
          valor: ROTULOS[decisao],
        })),
      ),
    );

    const trechos = el("div", "trechos");
    trechos.append(
      el("h2", "trechos-titulo", "Escolha o trecho"),
      el("p", "trechos-texto", "Escolha um trecho e comece. A cena aparece no roteiro, a decisão sai nas placas."),
    );
    for (const turno of TURNOS) {
      const cartao = botao(
        `cartao-rota${turno.nivel === "completo" ? " cartao-rota-destaque" : ""}`,
        "",
        () => comecar(turno.nivel),
      );
      cartao.append(
        el("span", "rota-nome", turno.nome),
        el("span", "rota-detalhe", turno.detalhe),
        el("span", "rota-marco", "km 0 · saída · chegada"),
      );
      trechos.append(cartao);
    }
    trechos.append(
      el(
        "p",
        "trechos-atalho",
        "Teclado: 1 pode sair, 2 espere e descanse, 3 replaneje a viagem, P pausa, Enter avança. Toque e leitor de tela funcionam em tudo.",
      ),
    );
    pista.append(colunaPortico, trechos);
    palco.append(pista);
  }

  function desenharPlacar(): HTMLElement {
    const janela = el("div", "janela-placar");
    if (!partida) return janela;
    const p = placar(partida);
    const progresso = el("progress", "janela-progresso");
    progresso.max = partida.casos.length;
    progresso.value = partida.respostas.length;
    progresso.setAttribute(
      "aria-label",
      `Progresso: ${partida.respostas.length} de ${partida.casos.length} cenas`,
    );
    janela.append(
      el("span", "janela-item", `Cena ${Math.min(partida.indice + 1, partida.casos.length)} de ${partida.casos.length}`),
      el("span", "janela-item", `Acertos: ${p.acertos}`),
      el("span", "janela-item", `Sequência: ${partida.sequencia}`),
      el("span", "janela-item", `Pontos: ${p.pontos}`),
      progresso,
    );
    return janela;
  }

  function desenharJogo(): void {
    if (!partida) return desenharInicio();
    const caso = casoAtual(partida);
    if (!caso) return desenharFim();
    palco.append(desenharPlacar());

    const pista = el("section", "pista pista-cena");
    const colunaPortico = el("div", "pista-portico");
    const roteiro = el("article", "roteiro roteiro-cena");
    roteiro.append(
      el("p", "roteiro-cabeca", `Cena · ${caso.local}`),
      el("h2", "roteiro-titulo", caso.titulo),
      el("p", "roteiro-texto", caso.cenario),
    );
    const dados = el("dl", "roteiro-dados");
    for (const [termo, valor] of [
      ["Valor combinado", caso.combinado],
      ["Condutor", caso.cartao],
    ] as const) {
      const linha = el("div", "roteiro-dado");
      linha.append(el("dt", "", termo), el("dd", "", valor));
      dados.append(linha);
    }
    roteiro.append(
      dados,
      el("p", "roteiro-pergunta", `Pergunta-chave: ${caso.perguntaChave}`),
    );
    const aparelho = portico([{ rotulo: "Janela da estrada", valor: caso.janela }]);
    aparelho.setAttribute("aria-label", "Resumo da janela da estrada nesta cena");
    colunaPortico.append(roteiro, aparelho);

    const lado = el("div", "pista-lado");
    const caixaConferencias = el("fieldset", "confere-rota");
    caixaConferencias.append(el("legend", "", "Antes de decidir, confira (vale pontos)"));
    CONFERENCIAS.forEach((rotulo, indice) => {
      const item = el("label", "confere-item");
      const marca = el("input", "");
      marca.type = "checkbox";
      marca.checked = conferencias[indice] ?? false;
      marca.disabled = fase !== "jogando";
      marca.addEventListener("change", () => {
        conferencias[indice] = marca.checked;
      });
      item.append(marca, el("span", "", rotulo));
      caixaConferencias.append(item);
    });
    lado.append(caixaConferencias);
    const teclas = el("div", "placas-decisao");
    DECISOES.forEach((decisao, indice) => {
      const b = botao(`placa-decisao placa-${decisao}`, "", () => decidir(decisao));
      b.append(
        el("span", "placa-numero", String(indice + 1)),
        el("span", "placa-nome", ROTULOS[decisao]),
      );
      b.disabled = fase !== "jogando";
      if (fase === "retorno" && ultimoRetorno?.decisaoCerta === decisao) {
        b.classList.add("placa-certa");
      }
      teclas.append(b);
    });
    lado.append(
      botao("botao-pausa", fase === "pausa" ? "Retomar" : "Pausar (P)", () => {
        fase = fase === "pausa" ? "jogando" : "pausa";
        desenhar();
      }),
    );
    pista.append(colunaPortico, lado);
    palco.append(pista, el("p", "placas-rotulo", "Sua decisão antes de sair"), teclas);

    if (fase === "pausa") {
      const aviso = el("section", "aviso aviso-pausa");
      aviso.setAttribute("role", "status");
      aviso.append(
        el("h2", "", "Sessão pausada"),
        el("p", "", "A estrada espera. Retome quando quiser, nada foi perdido."),
        botao("cartao-rota cartao-rota-destaque", "Retomar a sessão", () => {
          fase = "jogando";
          desenhar();
        }),
      );
      palco.append(aviso);
    }

    if (fase === "retorno" && ultimoRetorno) {
      const retorno = el(
        "section",
        `aviso ${ultimoRetorno.certa ? "aviso-certo" : "aviso-errado"}`,
      );
      retorno.setAttribute("role", "status");
      retorno.append(
        el(
          "h2",
          "",
          ultimoRetorno.certa
            ? `Decisão certa. Você fez ${ultimoRetorno.pontos} pontos nesta cena.`
            : `Decisão trocada: era ${ROTULOS[ultimoRetorno.decisaoCerta]}.`,
        ),
        el("p", "", `O sinal: ${caso.sinal}`),
        el("p", "", `O que fazer: ${caso.oQueFazer}`),
        botao(
          "cartao-rota cartao-rota-destaque",
          partida.indice + 1 >= partida.casos.length ? "Fechar o treino" : "Próxima cena",
          proximo,
        ),
      );
      palco.append(retorno);
    }
  }

  function desenharFim(): void {
    if (!partida) return desenharInicio();
    const p = placar(partida);
    const roteiro = el("section", "roteiro roteiro-fim");
    roteiro.append(
      el("p", "roteiro-cabeca", "Diário de bordo · chegada do treino"),
      el("h2", "roteiro-titulo", "Treino fechado"),
      el("p", "fim-placar", `${p.acertos} de ${p.total} acertos (${p.percentual}%)`),
      el("p", "fim-patente", `Patente: ${patente(p)} · ${p.pontos} de ${p.pontosMaximos} pontos`),
      el("p", "", veredito(p)),
      el("p", "", `Melhor sequência: ${p.melhorSequencia} decisões certas seguidas.`),
    );
    const tabela = el("ul", "fim-decisoes");
    for (const decisao of DECISOES) {
      const linha = p.porDecisao[decisao];
      tabela.append(el("li", "", `${ROTULOS[decisao]}: ${linha.acertos} de ${linha.total}`));
    }
    roteiro.append(tabela);
    const revisao = el("div", "revisao");
    revisao.append(el("h3", "", "Revisão cena a cena"));
    for (const resposta of partida.respostas) {
      const caso = partida.casos.find((c) => c.id === resposta.casoId);
      if (!caso) continue;
      const item = el("article", `revisao-item ${resposta.certa ? "ok" : "troca"}`);
      item.append(
        el("h4", "", `${caso.titulo} · ${ROTULOS[caso.decisao]}`),
        el("p", "", caso.sinal),
      );
      revisao.append(item);
    }
    roteiro.append(
      revisao,
      botao("cartao-rota cartao-rota-destaque", "Nova sessão completa", () => comecar("completo")),
      botao("cartao-rota", "Voltar ao início", () => {
        fase = "inicio";
        partida = null;
        desenhar();
      }),
    );
    palco.append(roteiro);
  }

  function desenharCasos(): void {
    const diario = el("section", "diario-bordo");
    diario.append(
      el("p", "roteiro-cabeca", "Diário de bordo das cenas"),
      el("h2", "diario-titulo", "Cenas e fonte"),
      el("p", "", FONTE.resumo),
      el(
        "p",
        "",
        "As 18 cenas são treino didático montado a partir das janelas citadas pela fonte. O treino é reconhecer o sinal antes de sair de casa.",
      ),
    );
    const buscaInput = el("input", "diario-busca");
    buscaInput.type = "search";
    buscaInput.placeholder = "Buscar cena, por exemplo: pico";
    buscaInput.value = busca;
    buscaInput.setAttribute("aria-label", "Buscar cena");
    buscaInput.addEventListener("input", () => {
      busca = buscaInput.value;
      desenhar();
      const novo = palco.querySelector<HTMLInputElement>(".diario-busca");
      novo?.focus();
      novo?.setSelectionRange(novo.value.length, novo.value.length);
    });
    const seletor = el("select", "diario-filtro");
    seletor.setAttribute("aria-label", "Filtrar por decisão");
    for (const [valor, rotulo] of [
      ["todas", "Todas as decisões"],
      ["sair", "Pode sair"],
      ["esperar", "Espere e descanse"],
      ["replanejar", "Replaneje a viagem"],
    ] as [Decisao | "todas", string][]) {
      const opcao = el("option", "", rotulo);
      opcao.value = valor;
      opcao.selected = filtro === valor;
      seletor.append(opcao);
    }
    seletor.addEventListener("change", () => {
      filtro = seletor.value as Decisao | "todas";
      desenhar();
    });
    const ferramentas = el("div", "diario-ferramentas");
    ferramentas.append(buscaInput, seletor);
    diario.append(ferramentas);

    const achados = filtrarCasos(busca, filtro, CASOS);
    if (achados.length === 0) {
      const vazio = el("div", "diario-vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhuma cena encontrada com essa busca."),
        botao("cartao-rota", "Limpar a busca", () => {
          busca = "";
          filtro = "todas";
          desenhar();
        }),
      );
      diario.append(vazio);
    } else {
      const lista = el("div", "diario-linhas");
      for (const caso of achados) {
        const linha = el("article", `linha-cena linha-${caso.decisao}`);
        const texto = el("div", "linha-texto");
        texto.append(
          el("p", "linha-local", caso.local),
          el("h3", "", caso.titulo),
          el("p", "", caso.cenario),
          el("p", "", caso.sinal),
        );
        linha.append(texto, el("p", `carimbo-decisao carimbo-${caso.decisao}`, ROTULOS[caso.decisao]));
        lista.append(linha);
      }
      diario.append(lista);
    }
    palco.append(diario);
  }

  function desenharHistorico(): void {
    const registros = lerRegistros();
    const diario = el("section", "diario-bordo");
    diario.append(
      el("p", "roteiro-cabeca", "Diário de bordo do treino"),
      el("h2", "diario-titulo", "Meu histórico neste navegador"),
    );
    if (avisoHistorico) {
      const erro = el("div", "diario-erro");
      erro.setAttribute("role", "alert");
      erro.append(
        el("p", "", avisoHistorico),
        botao("cartao-rota", "Apagar e recomeçar o histórico", () => {
          try {
            window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            // Sem acesso ao armazenamento, a tela segue utilizável.
          }
          avisoHistorico = null;
          desenhar();
        }),
      );
      diario.append(erro);
    }
    if (registros.length === 0) {
      const vazio = el("div", "diario-vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhuma sessão registrada ainda. Jogue uma sessão curta ou completa e o resultado aparece aqui."),
        botao("cartao-rota cartao-rota-destaque", "Jogar agora", () => {
          secao = "jogar";
          desenhar();
        }),
      );
      diario.append(vazio);
    } else {
      const lista = el("ul", "diario-historico");
      for (const registro of registros) {
        const data = new Date(registro.data).toLocaleDateString("pt-BR");
        lista.append(
          el(
            "li",
            "",
            `${data} · sessão ${registro.nivel}: ${registro.percentual}% de decisões certas`,
          ),
        );
      }
      diario.append(
        lista,
        botao("botao-pausa", "Apagar o histórico", () => {
          try {
            window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            avisoHistorico = "O navegador bloqueou a limpeza do histórico.";
          }
          desenhar();
        }),
      );
    }
    palco.append(diario);
  }

  function desenhar(): void {
    for (const [id, b] of botoesSecao) {
      b.classList.toggle("menu-trecho-ativo", id === secao);
      b.setAttribute("aria-current", id === secao ? "page" : "false");
    }
    limpar(palco);
    if (secao === "casos") return desenharCasos();
    if (secao === "historico") return desenharHistorico();
    if (fase === "inicio") return desenharInicio();
    if (fase === "fim") return desenharFim();
    return desenharJogo();
  }

  document.addEventListener("keydown", (evento) => {
    if (secao !== "jogar") return;
    const alvo = evento.target as HTMLElement | null;
    if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "SELECT")) return;
    if (evento.key === "1") decidir("sair");
    else if (evento.key === "2") decidir("esperar");
    else if (evento.key === "3") decidir("replanejar");
    else if (evento.key.toLowerCase() === "p" && partida) {
      fase = fase === "pausa" ? "jogando" : "pausa";
      desenhar();
    } else if (evento.key === "Enter" && fase === "retorno") proximo();
  });

  desenhar();
}
