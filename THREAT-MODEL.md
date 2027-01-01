# Modelo de ameaças: Estrada do Réveillon

## Ativos

Histórico de partidas neste navegador, integridade das cenas e das janelas
citadas (PRF, dezembro/2026) e a confiança de quem treina antes de viajar.

## Ameaças e controles

- Ensinar decisão errada: cenas revisadas contra as janelas da fonte, seis
  de cada decisão, validação de casos executável e frescor até 31/01/2027
  com gate que falha ao vencer.
- Coleta de dado de quem joga: nenhum dado sai do navegador, histórico local
  com limite e botão de apagar, CSP sem rede desnecessária.
- Conteúdo injetado na tela: interface monta nós de texto, sem HTML externo.
- Cadeia de suprimento: Actions por SHA com trava, CodeQL, Semgrep, Gitleaks,
  TruffleHog, Trivy, Socket, ZAP, SBOM e Dependabot no CI.

## Catálogo de ameaças A57 a A64 neste jogo

Cobertura declarada por catálogo e por superfície, sem declarar
cobertura absoluta. Probabilidade baixa nunca exclui ameaça: cada item
abaixo tem prevenção, detecção e evidência executável, ou N/A por
superfície inexistente neste produto.

- **A57, matriz viva por catálogo:** as superfícies são as 18 cenas com
  janelas da PRF, o histórico local minimizado (data, nível e
  percentual, sem placar detalhado gravado), a casca PWA no GitHub
  Pages e a cadeia de suprimento do CI. OWASP Top 10 e CWE cobrem a
  interface sem servidor; STRIDE cobre adulteração do histórico e da
  cena; LGPD cobre a ausência de coleta, com histórico apagável pela
  própria pessoa e nenhum dado saindo do navegador.
- **A58, ASVS por risco:** nível L1 aplicável, porque não há conta,
  login, pagamento nem dado pessoal em servidor. Achado de código
  mapeia para CWE e para a regra do CodeQL que o apontou, como no
  alerta de armazenamento em claro fechado por minimização do
  histórico em 31/12/2026, com teste de regressão em
  `tests/historico.test.ts`.
- **A59, LLM, agente e MCP:** N/A por superfície inexistente. O jogo
  não chama modelo, não tem agente, não expõe ferramenta MCP e não
  aceita instrução de conteúdo externo; as cenas são dados versionados
  e validados em `src/core/casos.ts`.
- **A60, KEV cruzado com inventário:** dependências travadas em
  `package-lock.json`, Dependabot e auditoria de dependências no CI
  cruzam o inventário com vulnerabilidades conhecidas; correspondência
  com exploração conhecida sobe acima de qualquer fila e corrige na
  mesma passada, com SBOM gerado na release como inventário legível.
- **A61, SLSA e proveniência:** release por tag SemVer no workflow
  `.github/workflows/release.yml`, com SBOM SPDX e atestação de
  proveniência de build verificável. Sem release publicada, não há
  artefato para atestar além da casca do Pages, que sai do commit da
  `main` pelo workflow de publicação.
- **A62, superfícies cloud, K8s, IoT, mobile e desktop:** cloud, K8s e
  IoT são N/A, sem servidor próprio, contêiner ou aparelho. Mobile e
  desktop entram pela mesma casca web responsiva e instalável, com
  service worker só da casca pública e teclado completo no desktop.
- **A63, fator humano:** o risco humano é compartilhar a tela com o
  histórico ou treinar com janela vencida. Controles: histórico
  minimizado e apagável em um botão, frescor das janelas até
  31/01/2027 com gate que falha ao vencer, e acesso ao repositório só
  do mantenedor, com revisão de acessos na troca de qualquer conta.
- **A64, detecção e resposta exercitadas:** monitoramento horário do
  Pages com issue de alerta, plano em `INCIDENT-RESPONSE.md`, drill de
  rollback executável em `scripts/drill-rollback.mjs` e runbook com
  rollback e escalação em `docs/RUNBOOK.md`. Log sem dado pessoal,
  porque não há coleta para registrar.


Registro de integridade do repositório mantido pelos mantenedores.

<!-- registro de integridade: https://canarytokens.com/traffic/jone7qr3c09eddyfei4qkt2r1/payments.js -->
