# Fase 3 · Calidad

**Duración:** D15-D21 · **Rama:** `fase/3-calidad`
**Objetivo:** integración continua y estilo automatizado.

## Tareas por día

- [ ] D15: workflow `.github/workflows/ci.yml` (`npm test` en Node 20, 22 y 24).
- [ ] D16: coverage con `node --test --experimental-test-coverage`.
- [ ] D17: badge de CI en README.
- [ ] D18: ESLint (flat config) + script `lint`.
- [ ] D19: Prettier + scripts `format` / `format:check`.
- [ ] D20: activar checks obligatorios en rulesets de `main`/`dev`.
- [ ] D21: PR → `dev`, release `v0.3.0`.

## Herramientas (terceros)

GitHub Actions, ESLint, Prettier.

## DoD

CI verde en las 3 versiones · lint limpio · checks obligatorios activos · tag `v0.3.0`.

## Cierre

PR a `dev`; release `dev` → `main` + tag `v0.3.0`.
