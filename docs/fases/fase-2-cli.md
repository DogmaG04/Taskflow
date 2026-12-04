# Fase 2 · CLI completa

**Duración:** D8-D14 · **Rama:** `fase/2-cli`
**Objetivo:** gestión completa de tareas desde el CLI.

## Tareas por día

- [ ] D8: `done <id>` + test.
- [ ] D9: `rm <id>` + test.
- [ ] D10: `edit <id> <texto>` + test.
- [ ] D11: `clear` (o `clear --done`) + test.
- [ ] D12: `--help` y errores claros (id inexistente, uso inválido).
- [ ] D13: `list --done` / `list --pending` + tests.
- [ ] D14: PR → `dev`, release `v0.2.0`.

## Herramientas

Solo Node nativo (sin dependencias).

## DoD

Todos los comandos con test · `npm test` verde · PR mergeado · tag `v0.2.0`.

## Cierre

PR a `dev`; release `dev` → `main` + tag `v0.2.0`.
