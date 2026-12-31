# Auditoria especializada: Estrada do Réveillon

A saída do Réveillon concentra pico em 30/12 das 9h às 12h e restrição de caminhão em pista simples em 31/12 das 16h às 22h, 01/01 das 6h às 12h e 03/01 das 16h às 22h, com fiscalização de velocidade, ultrapassagem e álcool. O jogo treina a decisão de sair, esperar ou replanejar cena a cena, antes de a família entrar no carro.

Fonte e data: PRF, dezembro/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido até 31/01/2027.

- AUD-01 design e personalidade: PASSA. Identidade própria de estrada de feira noturno com estrada, tokens versionados em src/styles/fontes-tokens.css, importado por src/index.css após a extração do monolito de estilo de 979 linhas em 2026-12-22, sem mudança visual, folha de contato contra os jogos vizinhos de caixa de mensagens e ata registrada em docs/DESIGN.md, sem arquétipo repetido e sem paleta Armadaine, descritor em docs/interface-descritor.json.
- AUD-02 layout visual: PASSA. Screenshot desktop 1440, tablet 768 e mobile 390 olhados no nascimento, zero sobreposição, corte ou overflow, baselines versionadas em tests/visual-baselines e rubrica do gate visual verde.
- AUD-03 UX e navegação: PASSA. Percurso exercido nos 3 tamanhos: início, cena, conferências, decisão, retorno, pausa, fim, busca e histórico, teclado 1, 2, 3, P e Enter, estados completos e toque de pelo menos 44 px medido na matriz de larguras.
- AUD-04 acessibilidade e performance: PASSA. Axe sem critical ou serious nos 3 tamanhos, contraste AA nas cores das decisões sobre papel e ameixa, budget medido no nascimento e registrado no log do lote, CLS contido pelo estado carregando com altura própria.
- AUD-05 front-end e código: PASSA. Console zero provado no gate visual e no console-check, innerHTML proibido no ESLint e ausente no código, sem monolito de interface, lint e typecheck verdes, estados e dados extremos testados.
- AUD-06 back-end, dados e segurança: PASSA. Sem servidor nem API, dados dos casos versionados com fonte, data e frescor que reprova o CI, histórico local validado contra adulteração, CSP fechada, CodeQL e Semgrep no CI, suíte adversária em docs/TESTE-ADVERSARIO.md.
- AUD-07 full-stack e contratos: PASSA. Fluxo ponta a ponta no navegador real do gate visual, da cena ao fim do treino e ao histórico, contrato interno entre núcleo puro e interface coberto por testes de interface e E2E de sessão curta.
- AUD-08 arsenal aplicado: PASSA. Cadeia referência, decisão e evidência em docs/DESIGN.md e docs/ARSENAL-2026-12-22.md, com referências adotadas, adaptadas e rejeitadas com motivo, sem bolha e sem cópia sem licença.
- AUD-09 cético independente: PASSA. Segunda verificação refez testes, coverage, mutação, gate visual e leitura dos screenshots tentando refutar cada PASSA acima, conferiu resíduo de modelo zero no grep, canário presente sem acessar a URL e snapshot sincronizado com o HEAD.
- AUD-01 design e personalidade: PASSA. Semelhança nova 0,1091
- AUD-02 layout visual: PASSA. Capturas de início e cena olhadas nas
- AUD-03 UX e navegação: PASSA. Percurso completo exercido (início,
- AUD-04 acessibilidade e performance: PASSA. Axe sem violações no
- AUD-05 front-end e código: PASSA. Console zero no jogo completo,
- AUD-06 back-end, dados e segurança: PASSA. Sem servidor nem API,
- AUD-07 full-stack e contratos: PASSA. Suíte completa verde com 41
- AUD-08 arsenal aplicado: PASSA. Referência, decisão e evidência
- AUD-09 cético independente: PASSA. Segunda verificação refez
