# Fases

Cada fase es una rama corta desde `dev` con su propio archivo. Estado y fechas: [../roadmap.md](../roadmap.md).

## Plantilla

1. Objetivo
2. Duración (días)
3. Rama
4. Tareas por día (checklist)
5. Herramientas de la fase
6. Criterios de cierre (DoD)
7. Cierre (PR/tag)

## Regla de cierre

Una fase se cierra cuando `npm test` está en verde, el PR está mergeado en `dev` y (si toca release) en `main` con tag. Nada se da por hecho sin tests.
