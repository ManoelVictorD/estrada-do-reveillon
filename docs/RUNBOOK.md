# Runbook de operação: Estrada do Réveillon


## Contexto

A saída do Réveillon concentra pico em 30/12 das 9h às 12h e restrição de caminhão em pista simples em 31/12 das 16h às 22h, 01/01 das 6h às 12h e 03/01 das 16h às 22h, com fiscalização de velocidade, ultrapassagem e álcool. O jogo treina a decisão de sair, esperar ou replanejar cena a cena, antes de a família entrar no carro.

Fonte e data: PRF, dezembro/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido até 31/01/2027. Recorte declarado: o produto trabalha só com o que a fonte publica; o que a fonte não publica entra como não publicado, nunca como zero inventado. Frescor com validade declarada e gate que falha ao vencer, para ninguém usar regra vencida sem perceber.

## Regras do produto

Dezoito cenas em linguagem simples, seis de cada decisão: sair com horário, janela e condutor conferidos; esperar no pico, no cansaço, na chuva, na fila ou na neblina; replanejar com álcool, ultrapassagem proibida, carro sem condição, documento vencido, celular na mão ou volta na janela mais disputada. Conferências de horário, janela e condutor valem pontos, placar com sequência, patente, histórico local, busca de cenas e teclado completo.

## Stack e operação

Jogo web em TypeScript com núcleo puro testável, interface acessível com leitor de tela e teclado, histórico só neste navegador, demonstração pública no GitHub Pages e nenhum dado coletado. Custo zero, código aberto MIT, português do Brasil, sem coleta de dado pessoal, sem segredo em código e sem rede desnecessária. Estados de carregamento, vazio e erro são tratados na interface; entrada extrema não quebra o fluxo e erro aparece em linguagem comum.

## Verificação

Testes automatizados, cobertura com piso medido, mutação dirigida quando o modelo a traz, fuzz de entradas, lint, typecheck, gate visual com console silencioso e acessibilidade, orçamento de performance e CI completo no GitHub. Detalhe executável em docs/MATRIZ-TESTES.md e vereditos em docs/ESPECIALISTAS.md.

## Rollback da casca do jogo

Se uma publicação quebrar a decisão treinada, por exemplo cena com
janela da PRF trocada, patente errada ou histórico que não abre, o
rollback é republicar o artefato anterior conhecido bom pelo workflow
`.github/workflows/pages.yml`, sem tocar no histórico salvo no
navegador de quem joga: a chave `estrada-do-reveillon:historico:v1`
guarda só data, nível e percentual de cada sessão, e a leitura atual
descarta campo estranho ou de formato antigo, então voltar a casca não
apaga nem corrompe o diário de bordo. O mecanismo é exercitado pelo
drill em `docs/DRILL-ROLLBACK.md`, executável com
`npm run build && node scripts/drill-rollback.mjs`, com RTO alvo de até
60 segundos para a página saudável voltar, conforme `docs/SLO.md`.
Depois de republicar, confira ao vivo o título da página, jogue a
sessão curta de 6 cenas até a patente e abra "Meu histórico" para
confirmar que os registros seguem legíveis antes de declarar o retorno
concluído. Correção definitiva entra em commit novo sobre a `main`,
com teste que reproduz a cena ou o cálculo que falhou, nunca reescrevendo
o histórico do repositório.

## Escalação e contatos

Escala para o mantenedor, Manoel Victor Duarte, em três situações: a
janela de pico ou de restrição de caminhão publicada divergir da fonte
da PRF citada nas cenas, porque treinar decisão errada antes da viagem
é o dano central do produto; o monitoramento horário de
`.github/workflows/uptime.yml` falhar em duas verificações seguidas ou
abrir issue de alerta sem recuperação; ou surgir relato de dado de quem
joga saindo do navegador, o que o desenho proíbe, já que não há conta,
não há coleta e o histórico é local e apagável pela própria pessoa.
Relato de vulnerabilidade segue `SECURITY.md` e o canal em
`public/.well-known/security.txt`, sem detalhe explorável em issue
pública. Incidente fechado ganha registro com data, causa e commit da
correção, e a lição vira teste de regressão quando couber, conforme
`INCIDENT-RESPONSE.md`.
