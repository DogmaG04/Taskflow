# Fase 1 · Núcleo

**Duración:** D2-D7 · **Rama:** `fase/1-nucleo`
**Objetivo:** persistencia robusta y CLI `add`/`list` con tests.

## Tareas por día

- [ ] D2: tests de `loadTasks` (archivo inexistente, JSON corrupto → error claro) y roundtrip de `saveTasks`.
- [ ] D3: `add` valida texto (trim, no vacío) e ids estables; `list` con formato limpio.
- [ ] D4: tests E2E del CLI (spawn con `TASKFLOW_FILE` temporal).
- [ ] D5: README de uso + `npm link`; limpieza.
- [ ] D6: PR `fase/1-nucleo` → `dev`.
- [ ] D7: release `v0.1.0` (PR `dev` → `main` + tag).

## Herramientas

`node:test`, `node:fs`, `node:child_process` (tests E2E). Sin dependencias aún.

## DoD

`npm test` verde · `add`/`list` funcionan contra archivo temporal · PR mergeado · tag `v0.1.0`.

## Cierre

PR a `dev`; release `dev` → `main` + tag `v0.1.0`.
