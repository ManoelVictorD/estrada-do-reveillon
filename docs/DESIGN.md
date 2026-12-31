# Design e identidade: Estrada do Réveillon


## Contexto

A saída do Réveillon concentra pico em 30/12 das 9h às 12h e restrição de caminhão em pista simples em 31/12 das 16h às 22h, 01/01 das 6h às 12h e 03/01 das 16h às 22h, com fiscalização de velocidade, ultrapassagem e álcool. O jogo treina a decisão de sair, esperar ou replanejar cena a cena, antes de a família entrar no carro.

Fonte e data: PRF, dezembro/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido até 31/01/2027. Recorte declarado: o produto trabalha só com o que a fonte publica; o que a fonte não publica entra como não publicado, nunca como zero inventado. Frescor com validade declarada e gate que falha ao vencer, para ninguém usar regra vencida sem perceber.

## Regras do produto

Dezoito cenas em linguagem simples, seis de cada decisão: sair com horário, janela e condutor conferidos; esperar no pico, no cansaço, na chuva, na fila ou na neblina; replanejar com álcool, ultrapassagem proibida, carro sem condição, documento vencido, celular na mão ou volta na janela mais disputada. Conferências de horário, janela e condutor valem pontos, placar com sequência, patente, histórico local, busca de cenas e teclado completo.

## Stack e operação

Jogo web em TypeScript com núcleo puro testável, interface acessível com leitor de tela e teclado, histórico só neste navegador, demonstração pública no GitHub Pages e nenhum dado coletado. Custo zero, código aberto MIT, português do Brasil, sem coleta de dado pessoal, sem segredo em código e sem rede desnecessária. Estados de carregamento, vazio e erro são tratados na interface; entrada extrema não quebra o fluxo e erro aparece em linguagem comum.

## Verificação

Testes automatizados, cobertura com piso medido, mutação dirigida quando o modelo a traz, fuzz de entradas, lint, typecheck, gate visual com console silencioso e acessibilidade, orçamento de performance e CI completo no GitHub. Detalhe executável em docs/MATRIZ-TESTES.md e vereditos em docs/ESPECIALISTAS.md.

## Arsenal aplicado: referência, decisão e evidência

Referências estudadas no arsenal de 851 referências (31/12/2026, incluindo a fila A108) e aplicadas neste produto. Referência é repertório, não molde: nenhum código foi copiado e a identidade é própria.

| Referência | Decisão que ela sustentou | Evidência no produto |
|---|---|---|
| godotengine/godot | Jogo como máquina de estados de cena: conferir, decidir, pontuar e avançar, sem regra espalhada na tela. | `src/core/jogo.ts` e `src/core/casos.ts` com 18 cenas testadas. |
| hajimehoshi/ebiten | Laço direto e entrada sem cerimônia: teclado 1, 2, 3, P e Enter e toque grande no celular. | `src/ui/app.ts` e testes de interface em `tests/ui.test.ts`. |
| recastnavigation/recastnavigation | Caminho calculado sobre o território: a decisão sair, esperar ou replanejar nasce da janela e da restrição, não de chute. | Conferências de horário, janela e condutor em `src/core/jogo.ts`. |
| dylantarre/animation-principles | Movimento projetado pelos princípios nomeados antes da ferramenta: antecipação na placa, freio na chegada, sem tremedeira. | `src/index.css` e folhas em `src/styles/`, com movimento reduzido respeitado. |
