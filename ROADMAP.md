# Roadmap por fases

Flujo: ramas cortas `fase/N-nombre` (o `docs/...`, `fix/...`) desde `dev` → PR a `dev` → release con PR `dev` → `main` + tag `vX.Y.Z`.
`main` es el producto estable; no se trabaja directo en ella. Commits convencionales (`feat:`, `fix:`, `docs:`, `chore:`...).

| Fase | Días | Rama | Objetivo |
|------|------|------|----------|
| 0 - Scaffolding | 1 | `fase/0-scaffold` | Estructura, package.json, README, .gitignore, repo en GitHub |
| 1 - Núcleo | 2-3 | `fase/1-nucleo` | `add`/`list`, persistencia JSON, tests con `node --test` |
| 2 - CLI completa | 4-5 | `fase/2-cli` | `done`, `rm`, `edit`, `clear`, `--help`, mensajes de error |
| 3 - Calidad | 6-7 | `fase/3-calidad` | GitHub Actions CI (test en varias versiones de Node), coverage |
| 4 - Herramientas de terceros | 8-10 | `fase/4-terceros` | ESLint + Prettier, pre-commit, salida bonita (chalk/ora/table), **ajuste de configuración** |
| 5 - Configuración y releases | 11-12 | `fase/5-config` | `.taskflowrc`, flags, ruta XDG, tags, GitHub Releases, publicar en npm (opcional) |
| 6 - Extras | 13+ | `fase/6-extras` | Filtros/prioridades/fechas, web UI opcional, docs |

Lo que no está construido todavía no está garantizado; esto es el plan, no una promesa.
