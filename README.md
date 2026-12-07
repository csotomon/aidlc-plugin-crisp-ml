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

## Cómo usarlo en AI-DLC

### 1. Requisitos
- Un proyecto con AI-DLC instalado (versión 2.11.5 o superior) y [Bun](https://bun.sh).
- El bundle de herramientas del plugin: `<tools-dir>` es `.kiro/tools` en un proyecto Kiro (`.claude/tools`, `.codex/tools`, etc. según el arnés).

### 2. Construir el plugin
Desde la raíz de este repositorio, con `<harness>` = `kiro` (Kiro IDE y Kiro CLI v3), `kiro-v2`, `claude`, `codex`, `cursor`, `copilot` u `opencode`:

```bash
bun <proyecto>/<tools-dir>/aidlc-plugin-validate.ts .
bun <proyecto>/<tools-dir>/aidlc-plugin-build.ts . <harness>
```

Para `kiro` el resultado queda en `dist/kiro-ide/`.

### 3. Instalar en el proyecto (Kiro)
Kiro no tiene store de plugins: copiar la carpeta es la decisión de confianza, así que revisa el contenido antes.

```bash
cp -r dist/kiro-ide/.kiro <proyecto>/
cd <proyecto>
AIDLC_PLUGIN_ROOT="$PWD/.kiro/aidlc-plugins/crisp-ml" AIDLC_PROJECT_DIR="$PWD" \
  AIDLC_HARNESS_DIR=.kiro aidlc engine plugin sync
# sin `aidlc` en el PATH:
AIDLC_PLUGIN_ROOT="$PWD/.kiro/aidlc-plugins/crisp-ml" AIDLC_PROJECT_DIR="$PWD" \
  AIDLC_HARNESS_DIR=.kiro bun .kiro/aidlc-plugins/crisp-ml/hooks/compose.ts
```

Kiro IDE además registra un hook de inicio de sesión que compone el plugin solo. Kiro CLI no: ahí ejecuta el comando a mano.
Para Claude Code, Codex, Cursor, Copilot y OpenCode usa el mecanismo de cada host con la salida de `plugin-build`; ver la doc de AI-DLC (`docs/harness-engineering/10-authoring-a-plugin.md`, sección 5).

### 4. Comprobar la instalación
```bash
aidlc engine plugin list     # o /aidlc plugin list en el chat
/aidlc --doctor              # debe mostrar "Plugin check (crisp-ml)" en ok
```

### 5. Ejecutar un workflow CRISP-ML(Q)
En el chat de Kiro, inicia AI-DLC con el scope del plugin:

```
/aidlc --scope crisp-ml-pipeline
```

Describe el problema de negocio en tu primer mensaje (por ejemplo, "predecir la baja de clientes a 30 días"). El scope también se elige por palabras clave como `machine learning` o `ml model`.

Flujo y qué se espera de ti en cada gate:

| Orden | Stage | Tú decides |
|---|---|---|
| 1 | `intent-capture` (core) | Confirmar la intención |
| 2 | `crisp-ml-business-data` | Criterios de éxito, datos disponibles, **GO / GO WITH CONDITIONS / NO-GO** |
| 3 | `requirements-analysis` (core) | Requisitos, incluidos los no funcionales de ML |
| 4 | `crisp-ml-data-engineering` | Estrategia de split, limpieza, features |
| 5 | `crisp-ml-model-engineering` | Métricas objetivo, baseline, algoritmos permitidos |
| 6 | `crisp-ml-model-evaluation` | **RELEASE / RELEASE WITH CONDITIONS / DO NOT RELEASE** |
| 7 | `crisp-ml-deployment` | Rollout, fallback, hardware |
| 8 | `crisp-ml-monitoring` | Señales, umbrales, política de reentrenamiento |

En cada stage el agente:
1. Escribe un archivo de preguntas `…-questions.md`. Responde en los campos `[Answer]:`.
2. Resume tus respuestas. Responde exactamente `Looks correct` para que genere los artefactos.
3. Genera los artefactos con las secciones de las plantillas y presenta el gate: **Approve** o **Request Changes**.

Los artefactos quedan en el directorio de registro del intent, bajo `<fase>/<stage>/`. Cada documento incluye una tabla de riesgos (tarea, requisito, riesgo, severidad, probabilidad, método de QA).

Si una decisión es NO-GO o DO NOT RELEASE, el stage la presenta como resultado válido con la fase a la que conviene volver. El plugin no vuelve atrás por su cuenta: tú decides cómo continuar (por ejemplo, pedir cambios en el stage o iniciar otra iteración).

### 6. Operación del plugin
```bash
aidlc engine plugin select aidlc,crisp-ml   # activar (por defecto todos los instalados están activos)
aidlc engine plugin select aidlc             # desactivar sin borrar archivos
/aidlc plugin sync                           # tras cada actualización del motor AI-DLC
/aidlc plugin select --rules-level crisp-ml=org   # mover las reglas del plugin a org.md o project.md
```

Las reglas del plugin (`memory/rules.md`) se escriben en una sección propia de `team.md`. Tus reglas van en otras secciones: la del plugin se reemplaza en cada sync.

## Límites conocidos

- `code-generation` y `build-and-test` del core no están en el scope. Los stages de data y model engineering escriben y prueban su propio código (`workspace_requires: true`).
- Los stages son de una sola pasada por intent. Volver a una fase anterior se hace con una nueva ejecución del stage.
- No incluye sensores propios con scripts; usa `required-sections` y `upstream-coverage` del core.

## Contribuir
Ejecuta `bun test tests/plugin.test.ts` y el validador antes de abrir un PR. Cambios en el comportamiento suben la versión en `.aidlc-plugin/plugin.json` y se registran en `CHANGELOG.md`. Los tags siguen `crisp-ml--v<versión>`.

## Licencia
Apache-2.0. Ver `LICENSE`.
