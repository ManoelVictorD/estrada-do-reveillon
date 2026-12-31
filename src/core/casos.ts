// Cenas do jogo Estrada do Réveillon.
//
// Fonte do contexto: a saída do Réveillon concentra pico em 30/12 das
// 9h às 12h e restrição de caminhão em pista simples em 31/12 das 16h
// às 22h, 01/01 das 6h às 12h e 03/01 das 16h às 22h, com fiscalização
// de velocidade, ultrapassagem e álcool (PRF, dezembro/2026, conforme
// análise de mercado de 28/12/2026).
//
// As 18 cenas são treino didático em linguagem simples. Elas treinam
// três decisões na estrada: sair quando horário, condutor e carro
// estão conferidos; esperar quando o pico, o cansaço ou o tempo pedem
// pausa; e replanejar quando álcool, documento, carro ou horário
// tornam a viagem errada do jeito que está.

export type Decisao = "sair" | "esperar" | "replanejar";

export interface Caso {
  id: string;
  local: string;
  titulo: string;
  cenario: string;
  combinado: string;
  janela: string;
  cartao: string;
  decisao: Decisao;
  sinal: string;
  oQueFazer: string;
  perguntaChave: string;
}

export const FONTE = {
  nome: "PRF",
  data: "dezembro/2026",
  atualizadoEm: "2026-12-31",
  validoAte: "2027-01-31",
  resumo:
    "Pico de saída em 30/12 das 9h às 12h e restrição de caminhão em pista simples em 31/12 das 16h às 22h, 01/01 das 6h às 12h e 03/01 das 16h às 22h, com fiscalização de velocidade, ultrapassagem e álcool (PRF, dezembro/2026).",
} as const;

export const ROTULOS: Record<Decisao, string> = {
  sair: "Pode sair",
  esperar: "Espere e descanse",
  replanejar: "Replaneje a viagem",
};

function cena(
  id: string, local: string, titulo: string, cenario: string,
  combinado: string, janela: string, cartao: string, decisao: Decisao,
  sinal: string, oQueFazer: string, perguntaChave: string,
): Caso {
  return { id, local, titulo, cenario, combinado, janela, cartao, decisao, sinal, oQueFazer, perguntaChave };
}

export const CASOS: readonly Caso[] = [
  cena("madrugada-livre", "Saída de madrugada", "Sair antes do pico, com tudo conferido", "A família quer sair dia 30/12 às 5h30, antes do pico das 9h às 12h. Condutor descansado, sem álcool, carro revisado e rota conhecida.", "30/12 às 5h30", "Fora do pico das 9h às 12h", "Descansado e sem álcool", "sair", "Horário fora do pico, condutor em condição de dirigir e fiscalização de velocidade, ultrapassagem e álcool sem nada a temer. É a saída segura.", "Saia no horário planejado, respeite o limite da via e pare a cada duas horas.", "O horário foge do pico e o condutor está em condição?"),
  cena("tarde-tranquila", "Volta da tarde", "Voltar no dia 2, sem pressa", "A volta foi marcada para 02/01 às 14h, fora das janelas de restrição de caminhão em pista simples e longe do pico de saída.", "02/01 às 14h", "Sem restrição na janela", "Descansado e sem álcool", "sair", "Dia e hora fora das janelas críticas citadas pela PRF e condutor descansado: a decisão é sair com calma.", "Saia, mantenha distância do veículo da frente e não force ultrapassagem em pista simples.", "A volta foge das janelas de restrição e do pico?"),
  cena("condutor-da-vez", "Churrasco da família", "O condutor da vez não bebeu", "Na festa, quem vai dirigir não bebeu nada e dormiu bem. A saída é dia 01/01 às 15h, depois da restrição das 6h às 12h.", "01/01 às 15h", "Restrição já encerrada", "Sem álcool e descansado", "sair", "Condutor sóbrio e descansado, horário depois da janela de restrição: fiscalização de álcool não é ameaça para quem fez a escolha certa antes.", "Saia com o condutor da vez e agradeça a ele na chegada.", "Quem dirige está sóbrio, descansado e fora da janela crítica?"),
  cena("revisao-feita", "Oficina do bairro", "Carro revisado na véspera", "Freio, pneu, luz e óleo conferidos dia 29/12. Saída dia 30/12 às 7h, antes do pico, com paradas planejadas.", "30/12 às 7h", "Antes do pico das 9h", "Descansado e sem álcool", "sair", "Revisão feita, horário antes do pico e paradas planejadas: o plano está completo.", "Saia e cumpra as paradas, mesmo sem cansaço aparente.", "Carro, horário e paradas estão conferidos?"),
  cena("rota-conhecida", "Estrada conhecida", "Rota de sempre, sem atalho", "A rota é a de sempre, pista dupla na maior parte, saída dia 31/12 às 9h, antes da restrição das 16h às 22h em pista simples.", "31/12 às 9h", "Antes da restrição das 16h", "Descansado e sem álcool", "sair", "Rota conhecida e janela livre: sair cedo é a decisão que evita a fila e a pressa.", "Saia no horário e não troque a rota conhecida por atalho desconhecido.", "A janela está livre e a rota é conhecida?"),
  cena("chegada-com-folga", "Casa da praia", "Chegar com folga para a virada", "Saindo dia 30/12 às 6h, a chegada prevista é no começo da tarde, com folga para imprevisto sem correr.", "30/12 às 6h", "Fora do pico", "Descansado e sem álcool", "sair", "Folga no relógio é o que separa viagem de aposta: sem pressa, não há ultrapassagem forçada.", "Saia cedo e guarde a folga: ela é o seu item de segurança.", "A chegada tem folga sem precisar correr?"),
  cena("pico-das-nove", "Saída da cidade", "Todo mundo saindo às 10h", "O plano é sair dia 30/12 às 10h, bem no pico das 9h às 12h. Dá para esperar até o começo da tarde sem perder a reserva.", "30/12 às 10h", "Pico das 9h às 12h", "Descansado e sem álcool", "esperar", "Sair no pico é entrar na fila que a PRF já anunciou. Esperar algumas horas troca congestionamento por estrada livre.", "Espere o pico passar, almoce com calma e saia no começo da tarde.", "Dá para esperar o pico passar sem perder nada?"),
  cena("cansaco-bateu", "Posto de estrada", "O cansaço bateu no meio do caminho", "Depois de quatro horas dirigindo, o olho pesa e o bocejo repete. O próximo posto fica a cinco minutos.", "Agora, no posto", "Estrada segue depois", "Cansado", "esperar", "Cansaço ao volante não se vence com café nem com janela aberta. Parar e descansar é a decisão que chega.", "Pare no posto, descanse de verdade ou troque de condutor antes de seguir.", "O corpo já avisou que é hora de parar?"),
  cena("chuva-forte", "Serra com chuva", "Chuva forte na serra", "A chuva apertou, a visibilidade caiu e a pista simples está escorregadia. Há um restaurante com estacionamento logo adiante.", "Agora, na serra", "Visibilidade baixa", "Descansado, mas tenso", "esperar", "Com visibilidade baixa, a fiscalização de velocidade é o menor problema: o risco é não enxergar o que vem. Esperar a chuva aliviar protege todo mundo.", "Pare em local seguro, espere a chuva aliviar e só então retome devagar.", "Você enxerga o suficiente para seguir com segurança?"),
  cena("fila-parada", "Congestionamento", "Fila parada sem previsão", "A fila parou e o aplicativo não mostra previsão. O acostamento está livre e um colega sugere passar por ele.", "Agora, na fila", "Trânsito parado", "Descansado e sem álcool", "esperar", "Acostamento não é faixa de ultrapassagem: é infração e é onde mora o imprevisto. Esperar na fila é chato e é o certo.", "Fique na faixa, ligue o pisca-alerta se preciso e espere a fila andar.", "O atalho pelo acostamento vale a infração e o risco?"),
  cena("noite-sem-dormir", "Virada do ano", "Sair logo depois da virada", "A festa acabou às 2h, ninguém dormiu e a ideia é pegar a estrada na hora para fugir do movimento de 01/01.", "01/01 às 2h", "Madrugada pós-festa", "Sem dormir", "esperar", "Sem dormir, o reflexo cai como o de quem bebeu. A estrada de madrugada não perdoa olho fechando.", "Durma primeiro e saia depois das 12h, fora da restrição e descansado.", "Alguém dormiu o suficiente para dirigir?"),
  cena("neblina-manha", "Manhã de neblina", "Neblina fechada na baixada", "A neblina fechou a baixada e os faróis dos outros somem a poucos metros. O plano era sair às 6h30 do dia 03/01.", "03/01 às 6h30", "Neblina fechada", "Descansado e sem álcool", "esperar", "Neblina pede espera, não farol alto. Sair quando o sol levantar a neblina é decisão de quem quer chegar.", "Espere a neblina levantar, tome café da manhã e saia com visibilidade.", "A visibilidade permite enxergar o veículo da frente?"),
  cena("bebeu-e-quer-dirigir", "Festa da virada", "Bebeu e quer dirigir mesmo assim", "O condutor bebeu na festa e insiste que está bem para dirigir de volta dia 01/01 de manhã, na janela de restrição das 6h às 12h.", "01/01 de manhã", "Restrição das 6h às 12h", "Bebeu álcool", "replanejar", "Álcool e volante não negociam, e a fiscalização de álcool está reforçada. O plano precisa de outro condutor ou outro dia.", "Replaneje: condutor sóbrio, carona, aplicativo ou dormir e sair depois das 12h.", "Quem bebeu pode ser o condutor?"),
  cena("caminhao-pista-simples", "Pista simples", "Caminhão lento e pressa atrás", "Dia 31/12 às 18h, pista simples em janela de restrição de caminhão, fila atrás de um veículo lento e vontade de ultrapassar em faixa contínua.", "31/12 às 18h", "Restrição das 16h às 22h", "Descansado, mas com pressa", "replanejar", "Ultrapassagem em faixa contínua é a infração que a fiscalização procura e o acidente que a estatística registra. O plano de horário estava errado.", "Replaneje a próxima viagem fora da janela e, agora, siga atrás sem forçar a ultrapassagem.", "A pressa justifica ultrapassar onde é proibido?"),
  cena("sem-revisao", "Garagem de casa", "Pneu careca e viagem longa", "Na véspera, o pneu está careca, a luz de freio queimada e a viagem é de seis horas com a família toda.", "30/12 de manhã", "Pico se aproximando", "Descansado e sem álcool", "replanejar", "Carro sem condição não entra na estrada da virada. Trocar o pneu e a lâmpada, ou adiar, é o plano certo.", "Replaneje: conserte antes de sair ou adie a viagem com a família avisada.", "O carro está em condição de viajar seis horas?"),
  cena("documento-vencido", "Blitz anunciada", "Documento e habilitação vencidos", "A habilitação venceu no mês passado e o documento do carro está atrasado. A rota passa por fiscalização reforçada de velocidade e álcool.", "31/12 à tarde", "Fiscalização reforçada", "Descansado e sem álcool", "replanejar", "Sem documento em dia, a viagem termina na blitz. Regularizar ou trocar o condutor é o replanejamento necessário.", "Replaneje com condutor habilitado e documento regularizado antes de sair.", "Documento e habilitação estão em dia para a fiscalização?"),
  cena("celular-na-mao", "Estrada em movimento", "Celular na mão o caminho todo", "O condutor responde mensagem, grava vídeo da estrada e olha o mapa no colo, a 100 por hora, com criança no banco de trás.", "Agora, em movimento", "Velocidade de rodovia", "Distraído no celular", "replanejar", "Celular na mão tira olho, mão e atenção da estrada ao mesmo tempo. O plano precisa de navegador no suporte e copiloto cuidando das mensagens.", "Replaneje os papéis: quem dirige só dirige, quem vai ao lado cuida do celular e do mapa.", "Quem dirige está olhando para a estrada ou para a tela?"),
  cena("volta-domingo-pico", "Volta do domingo", "Voltar no pico do dia 3", "A volta está marcada para 03/01 às 17h, dentro da restrição das 16h às 22h e no movimento de retorno de todo mundo.", "03/01 às 17h", "Restrição das 16h às 22h", "Descansado e sem álcool", "replanejar", "Voltar na janela mais disputada é escolher fila, cansaço e pressa no fim da viagem. Mudar para a manhã ou para o dia seguinte muda tudo.", "Replaneje a volta para fora da janela das 16h às 22h do dia 03/01.", "A volta precisa mesmo ser na janela mais disputada?"),
];

export function validarCasos(casos: readonly Caso[]): string[] {
  const erros: string[] = [];
  const ids = new Set<string>();
  for (const caso of casos) {
    if (ids.has(caso.id)) erros.push(`id repetido: ${caso.id}`);
    ids.add(caso.id);
    if (caso.local.trim().length < 3) erros.push(`${caso.id}: local curto demais`);
    for (const campo of ["titulo", "cenario", "sinal", "oQueFazer", "perguntaChave"] as const) {
      if (caso[campo].trim().length < 10) erros.push(`${caso.id}: campo ${campo} curto demais`);
    }
    for (const campo of ["combinado", "janela", "cartao"] as const) {
      if (caso[campo].trim().length < 3) erros.push(`${caso.id}: campo ${campo} curto demais`);
    }
    if (!(caso.decisao in ROTULOS)) erros.push(`${caso.id}: decisao desconhecida`);
  }
  for (const decisao of Object.keys(ROTULOS) as Decisao[]) {
    const total = casos.filter((c) => c.decisao === decisao).length;
    if (total < 3) erros.push(`decisao ${decisao} com só ${total} casos`);
  }
  return erros;
}

export function frescorVencido(hoje: Date): boolean {
  const validade = new Date(`${FONTE.validoAte}T23:59:59-03:00`);
  return hoje.getTime() > validade.getTime();
}
