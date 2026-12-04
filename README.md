# taskflow

CLI de gestión de tareas en Node.js, sin dependencias. Proyecto por fases: ver [docs/roadmap.md](docs/roadmap.md).

## Requisitos

Node.js >= 18

## Uso

```sh
node src/index.js add "Comprar leche"   # añadir tarea
node src/index.js list                  # listar tareas
```

Opcional: `npm link` para usar el comando `taskflow`, o `npm i -g .`.
Las tareas se guardan en `tasks.json` (variable `TASKFLOW_FILE` para cambiar la ruta).

## Desarrollo

```sh
npm test
```

## Ramas

- `main`: producto estable; solo recibe releases desde `dev` (PR + tag `vX.Y.Z`).
- `dev`: integración; aquí llegan los PR de las ramas de trabajo.
- Ramas cortas desde `dev`: `fase/N-nombre` (fases del roadmap), `docs/...`, `fix/...`.

Ver [docs/branches.md](docs/branches.md) y [docs/roadmap.md](docs/roadmap.md).
