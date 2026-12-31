# Matriz de testes: Estrada do Réveillon

A saída do Réveillon concentra pico em 30/12 das 9h às 12h e restrição de caminhão em pista simples em 31/12 das 16h às 22h, 01/01 das 6h às 12h e 03/01 das 16h às 22h, com fiscalização de velocidade, ultrapassagem e álcool. O jogo treina a decisão de sair, esperar ou replanejar cena a cena, antes de a família entrar no carro.

Fonte e data: PRF, dezembro/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido até 31/01/2027.

| Camada | Técnica e ferramenta | Comando | Evidência |
| --- | --- | --- | --- |
| Unidade | Vitest, motor puro e histórico | npm test | 34 testes |
| Interface | Vitest com jsdom, fluxo completo | npm test | tests/ui.test.ts |
| Coverage | v8 com thresholds ratchet 97 linhas, 94 statements, 88 branches, 96 funções | npm run test:coverage | medido 97,8, 94,6, 89,0 e 96,3 no nascimento |
| Mutação | Mutação dirigida com break de 100% | npm run mutation | 7 mutants em mutacao.config.mjs |
| Fuzz | Fuzz determinístico de 10 mil partidas e lixo de histórico | npm test | tests/fuzz.test.ts |
| Propriedade | Metamórfico de embaralhar, combinatório nível e semente, proveniência do histórico | npm test | tests/jogo.test.ts e tests/fuzz.test.ts |
| Acessibilidade | axe-core no navegador, 3 tamanhos, zero critical ou serious | npm run visual-check | tests/visual-regression.mjs |
| Regressão visual | Screenshot desktop, tablet e mobile contra baseline versionada com pixelmatch | npm run visual-check | tests/visual-baselines |
| Console | Console silencioso jogando a sessão inteira | node scripts/console-check.mjs | job Console silencioso no CI |
| Matriz de aparelhos | Larguras 320 a 1920 px e paisagens, overflow e toque | npm run visual-check | gate visual |
| Performance | Budget medido com gzip e Lighthouse CI | npm run perf-budget | scripts/perf-budget.mjs, lighthouserc.json |
| Frescor | Validade da fonte que reprova o CI ao vencer | npm run check:frescor | workflow frescor-dados |
| Lint e tipos | ESLint com innerHTML proibido, tsc estrito, knip | npm run lint, npm run typecheck, npm run knip | CI |
| SAST | CodeQL security-extended e Semgrep com SARIF | CI | job codeql e semgrep |
| Segredo | Gitleaks com trava A51 e TruffleHog | CI | jobs gitleaks e secret-scan |
| Dependência | npm audit, Trivy, Socket, dependency review | CI | jobs audit, trivy, socket |
| DAST | ZAP baseline semanal com gate HIGH | workflow zap | .zap/rules.tsv |
| Supply chain | SBOM CycloneDX, Scorecard, actions.lock, zizmor | CI | jobs sbom, scorecard, lockfile, zizmor |
| Adversarial | Casos de fronteira e histórico adulterado | npm test | docs/TESTE-ADVERSARIO.md |
| E2E | Sessão curta inteira no navegador real do gate visual e do console-check | npm run visual-check | Chromium headless |
| Rollback | Reverter commit pela API e republicar Pages, roteiro em INCIDENT-RESPONSE.md | manual provado no nascimento por dry-run de push | INCIDENT-RESPONSE.md |
| Contrato de dados | N/A por superfície: não há pipeline nem arquivo de dados externo, os casos são código versionado com validação | npm test | validarCasos em src/core/casos.ts |
| Falha de rede | N/A por superfície: o jogo não faz chamada de rede em tempo de uso | leitura de src | sem fetch no código |
| API sombra | N/A por superfície: não há API nem servidor | leitura da árvore | sem rotas |
| Firmware e HIL | N/A por superfície: sem hardware | não se aplica | jogo web estático |
