# Especialistas: Estrada do Réveillon

A saída do Réveillon concentra pico em 30/12 das 9h às 12h e restrição de caminhão em pista simples em 31/12 das 16h às 22h, 01/01 das 6h às 12h e 03/01 das 16h às 22h, com fiscalização de velocidade, ultrapassagem e álcool. O jogo treina a decisão de sair, esperar ou replanejar cena a cena, antes de a família entrar no carro.

Fonte e data: PRF, dezembro/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido até 31/01/2027.

- ESP-01 Produto/requisitos: PASSA. Dor, persona, JTBD, North Star,
- ESP-02 Arquitetura de software: PASSA. Núcleo puro em `src/core`
- ESP-03 UX/UI/design system: PASSA. Identidade de estrada de feira noturno com estrada com tokens versionados em `docs/DESIGN.md`, estados
- ESP-04 Front-end: PASSA. TypeScript tipado, CSP fechada, sem
- ESP-05 Back-end/API: N/A. Sem servidor, API ou banco: jogo
- ESP-06 Dados/BI: PASSA. Cenas com fonte, data e validade que
- ESP-07 Mobile/PWA: PASSA. Responsivo na matriz de 320 a 1920 px e
- ESP-08 Desktop: N/A. Sem aplicativo desktop; a web responsiva
- ESP-09 IoT/embarcado: N/A. Sem firmware nem hardware.
- ESP-10 Cloud/DevOps/SRE: PASSA. GitHub Pages com uptime horário,
- ESP-11 Segurança ofensiva: PASSA. Teste adversário documentado e
- ESP-12 Segurança defensiva/AppSec: PASSA. CSP restritiva,
- ESP-13 Privacidade/LGPD/governança de IA: PASSA. Sem coleta, sem
- ESP-14 QA/testes: PASSA. Unidade, interface, fuzz, mutação com
- ESP-15 Performance: PASSA. Orçamento de celular declarado e
- ESP-16 Acessibilidade: PASSA. Skip link com âncora real, teclado
- ESP-17 Código limpo/higiene: PASSA. Lint, typecheck e formato
- ESP-18 Documentação/DX: PASSA. README com fonte e honestidade
- ESP-19 Release/supply chain: PASSA. Actions por SHA com
- ESP-20 Observabilidade/incidente: PASSA. Uptime de Pages,
- ESP-21 Dados/ML/IA: N/A. Nenhum modelo, inferência ou dado de
- ESP-15 Performance: PASSA. `scripts/perf-budget.mjs` via npm run perf-budget no CI e job Elevacao ESP verde no HEAD.
- ESP-16 Acessibilidade: PASSA. axe no job Elevacao ESP e teclado em `scripts/teclado-check.mjs`.
- ESP-17 Codigo limpo e higiene: PASSA. job lint + testes + build verde, npm run lint e typecheck.
- ESP-18 Documentacao e DX: PASSA. README com exemplo executavel em
- ESP-19 Release e supply chain: PASSA. `.github/workflows/release.yml` com SBOM SPDX e attestations write, job SBOM (CycloneDX) verde e drill de rollback com RTO medido.
- ESP-20 Observabilidade e incidente: PASSA. `.github/workflows/uptime.yml`, `docs/SLO.md`, `INCIDENT-RESPONSE.md`, security.txt publicado e `docs/RUNBOOK.md` criado nesta passada.
- ESP-21 Dados, ML e IA Aplicada: N/A justificado: nenhum modelo, inferencia ou dado de treinamento.
| Codigo | Disciplina | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | JTBD, North Star, guarda, OST com tres solucoes e teste de suposicao, Kano como hipotese sem amostra e CD3 sem numero inventado em docs/PRODUTO.md |
| ESP-02 | Arquitetura de software | PASSA | mapa de contextos, topologia de times e N/A justificados de CQRS, toggles e saga em docs/architecture.md, ADR existente conferido onde ha |
| ESP-03 | UX/UI/design system | PASSA | identidade propria e referencias em docs/DESIGN.md, mapa de jornada, percurso cognitivo com quatro perguntas e divulgacao progressiva registrados |
| ESP-04 | Front-end | PASSA | schema.org, Open Graph, sitemap e robots conferidos na pagina servida, console sem log no HTML, camadas de cascata CSS aplicadas na folha de entrada |
| ESP-05 | Back-end/API | N/A | N/A por superficie inexistente: jogo estatico sem servidor, sem API e sem conta. If-Match e OpenAPI nao tem recurso onde atuar. |
| ESP-06 | Dados/BI | PASSA | dicionario com grao, camada semantica de definicao unica e decisao de variacao lenta tipo 2 em docs/DICIONARIO-DE-DADOS.md |
| ESP-07 | Mobile/PWA | PASSA | manifest completo ou N/A explicito de instalavel e share_target, armazenamento persistente e sincronizacao periodica decididos em docs/MOBILE.md |
| Codigo | Catalogo para decisao | Veredito e evidencia |
|---|---|---|
| ESP-08 Desktop | Electron endurecido e particao de sessao por contexto (inserido em 2026-12-22, documentacao do Electron, session e clearStorageData) | N/A justificado: sem aplicativo desktop empacotado, superficie inexistente |
| ESP-09 IoT/embarcados | Validacao de todo dado de entrada do dispositivo por tamanho, estrutura e conteudo (inserido em 2026-12-22, ETSI EN 303 645, provisao 5.13) | N/A justificado: sem firmware, sensor ou hardware proprio, superficie inexistente |
| ESP-10 Cloud/DevOps/SRE | SLO com orcamento de erro, rollback exercitado e postmortem sem culpa (inserido em 2026-12-22, Google SRE Book, capitulo 15) | PASSA: `docs/SLO.md`, `docs/ROLLBACK.md` e `docs/RUNBOOK.md` conferidos, com postmortem sem culpa registrado onde faltava nesta passada |
| ESP-11 Seguranca ofensiva | Engano de cache web e confusao de caminho pelo caminho real (inserido em 2026-12-22, OWASP Cheat Sheet Series, Web Cache Security) | N/A justificado para engano de cache: sem rota autenticada, sem sessao e sem resposta privada para cache compartilhado guardar; pagina estatica publica |
| ESP-12 Seguranca defensiva/AppSec | DAST ZAP com fail_action e instalacao Python com verificacao de hash onde houver requirements (inserido em 2026-12-22, documentacao oficial do pip, Secure installs) | PASSA: ZAP com fail_action true conferido em `.github/workflows/zap.yml`; sem requirements Python, hash de pip e N/A por superficie inexistente |
| ESP-13 Privacidade/LGPD/governanca de IA Aplicada | Plano de comunicacao de incidente com dado pessoal (inserido em 2026-12-22, LGPD artigo 48 e Resolucao CD/ANPD 15/2024) | PASSA aplicado nesta passada em `INCIDENT-RESPONSE.md`: avaliacao de risco, comunicacao em ate tres dias uteis quando o criterio legal se aplicar e registro de todo incidente por no minimo cinco anos; `PRIVACY.md` conferido |
| ESP-14 QA todas as camadas | Teste de confirmacao e de regressao apos correcao de defeito (inserido em 2026-12-22, ISTQB CTFL v4.0, secao 2.2.3) | PASSA aplicado nesta passada em `docs/MATRIZ-TESTES.md`, com conferencia de zero GAP aberto real na matriz |
