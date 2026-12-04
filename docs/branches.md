# Ramas, PRs y releases

## Modelo

- `main`: producto estable. Solo entra por PR desde `dev` + tag `vX.Y.Z`. Nunca se commitea directo.
- `dev`: integración. Aquí llegan los PR de las ramas de trabajo.
- Ramas cortas desde `dev`: `fase/N-nombre`, `docs/tema`, `fix/tema`.

## Ramas existentes

| Rama | Estado |
|------|--------|
| `main` | protegida, producto |
| `dev` | protegida, integración |
| `fase/1-nucleo` | creada, en sync con `dev` |
| `fase/2-cli` | creada, en sync con `dev` |
| `fase/3-calidad` | creada, en sync con `dev` |
| `fase/4-terceros` | creada, en sync con `dev` |
| `fase/5-config` | creada, en sync con `dev` |
| `fase/6-extras` | se crea al empezar la fase 6 |

## Comandos

```sh
# empezar trabajo
git checkout dev && git pull
git checkout -b fase/N-nombre dev

# publicar y abrir PR a dev
git push -u origin fase/N-nombre
gh pr create --base dev --head fase/N-nombre

# sincronizar con dev
git checkout fase/N-nombre && git merge dev
```

## Cierre de fase

1. PR de la rama de fase → `dev` (CI verde a partir de la fase 3).
2. PR `dev` → `main` como release.
3. Tag `vX.Y.Z` + GitHub Release.

Commits: `feat:`, `fix:`, `docs:`, `chore:`, `test:`.

## Protección (rulesets aplicados)

| Rama | Reglas |
|------|--------|
| `main` | PR obligatorio (0 aprobaciones, merge propio permitido), sin push directo, sin force-push, sin borrado, sin bypass |
| `dev` | sin force-push, sin borrado |

Activar checks obligatorios cuando exista CI (fase 3): *Settings → Rules → `main`/`dev` → Require status checks*.

## Notas

- El repo usa **SHA-256** (GitHub lo soporta); un repo local SHA-1 no puede pushear a él.
- El directorio `docs/` y el prefijo de rama `docs/...` son cosas distintas; no chocan.
