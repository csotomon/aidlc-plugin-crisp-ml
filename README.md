# crisp-ml

Plugin de AI-DLC que guía el desarrollo de un modelo de machine learning con
[CRISP-ML(Q)](https://arxiv.org/abs/2003.05155) (Studer et al., 2021). Cada fase
exige el ciclo de calidad del método: requisito, riesgos y método de QA por tarea.

## Qué agrega

| Fase CRISP-ML(Q) | Stage | Fase AI-DLC | Artefactos |
|---|---|---|---|
| 1. Business and Data Understanding | `crisp-ml-business-data` | ideation | business-understanding, data-assessment, feasibility-decision |
| 2. Data Engineering | `crisp-ml-data-engineering` | construction | data-preparation-spec, data-quality-report |
| 3. Model Engineering | `crisp-ml-model-engineering` | construction | model-specification, experiment-log, model-card |
| 4. Evaluation (QA) | `crisp-ml-model-evaluation` | construction | evaluation-report, release-decision |
| 5. Deployment | `crisp-ml-deployment` | operation | deployment-plan, deployment-validation |
| 6. Monitoring and Maintenance | `crisp-ml-monitoring` | operation | monitoring-plan, maintenance-plan |

Todos los artefactos llevan el prefijo `crisp-ml-`.

- **Scope** `crisp-ml-pipeline`: opt-in. Ejecuta los seis stages, más los stages core `intent-capture` y `requirements-analysis`. Los demás scopes no cambian.
- **Contribuciones** (aditivas, no editan core): `requirements-analysis` recibe un paso con requisitos no funcionales de ML y consume los artefactos de la fase 1; `intent-capture` entra al scope.
- **Agentes**: `crisp-ml-data-scientist-agent` y `crisp-ml-mlops-agent`. La evaluación la lidera `aidlc-quality-agent`.
- **Knowledge**: guía metodológica por fase en `knowledge/`.
- **Templates** (`memory/templates/`): las secciones `##` de cada artefacto las verifica el sensor `required-sections`.
- **Reglas** (`memory/rules.md`): reglas de calidad del equipo, nivel `team`.
- **Doctor**: `tools/crisp-ml-doctor.ts`.

Los gates de decisión (`GO / NO-GO` en la fase 1, `RELEASE / DO NOT RELEASE` en la fase 4)
son resultados válidos: el stage los presenta a la persona, que decide si se vuelve a una fase anterior.

## Validar, construir y probar

Con el bundle de herramientas de AI-DLC (`<tools-dir>` = `.kiro/tools` en un proyecto instalado):

```bash
bun <tools-dir>/aidlc-plugin-validate.ts .
bun <tools-dir>/aidlc-plugin-build.ts . kiro          # genera dist/kiro-ide/
bun <tools-dir>/aidlc-plugin-test.ts . --install <proyecto> --harness kiro
```

Tests de contenido del propio plugin (sin dependencias): `bun test tests/plugin.test.ts`.

Última verificación (AI-DLC 2.11.5): validate sin errores y `aidlc-plugin-test` `CLEAN` en los siete
arnés (claude, codex, copilot, cursor, opencode, kiro, kiro-v2), con 0 drops y segunda composición
idempotente. En una composición real sobre Claude, `doctor` reporta 0 problemas y el paso que agrega
el plugin a `requirements-analysis` queda antes de su Completion Handoff. Declara `core@>=2.11.5`.
No se ha ejecutado un workflow completo con un agente.

## Versionado

Tags con la convención de AI-DLC: `crisp-ml--v<versión>` (por ejemplo `crisp-ml--v0.1.1`).

## Instalar en Kiro

Kiro no tiene store de plugins: instalar es copiar archivos ejecutables, sin gate de confianza.
Revisa el contenido y fija un tag antes de usarlo.
El repo contiene el código fuente del plugin; `dist/` se genera con el build.

```bash
cp -r dist/kiro-ide/.kiro <proyecto>/
AIDLC_PLUGIN_ROOT="<proyecto>/.kiro/aidlc-plugins/crisp-ml" AIDLC_PROJECT_DIR="<proyecto>" \
  AIDLC_HARNESS_DIR=.kiro aidlc engine plugin sync
```

Kiro IDE compone solo al iniciar sesión (hook SessionStart incluido). Después de cada
actualización del motor AI-DLC ejecuta `/aidlc plugin sync`. Para usarlo: `/aidlc --scope crisp-ml-pipeline`.

## Límites conocidos

- `code-generation` y `build-and-test` del core no están en el scope. Los stages de data y model engineering escriben y prueban su propio código (`workspace_requires: true`).
- Los stages son de una sola pasada por intent. Volver a una fase anterior se hace con una nueva ejecución del stage.
- No incluye sensores propios con scripts; usa `required-sections` y `upstream-coverage` del core.
