---
title: Whisker Island
titleEs: Whisker Island
summary: An offline-first Flutter puzzle game concept combining Flutter, Flame and a testable puzzle domain.
summaryEs: Un concepto de juego de puzles offline-first con Flutter y Flame y un dominio de puzles verificable mediante tests.
bodyEs:
  - "Whisker Island es una experiencia móvil de puzles inspirada en la mecánica de los nonogramas. El foco de ingeniería es una arquitectura offline-first adecuada para dispositivos con recursos limitados."
  - "El proyecto separa las reglas del dominio del puzle de la presentación y la persistencia. Flutter proporciona la capa de aplicación, Flame se ocupa de la representación del juego y el dominio está diseñado para permitir validaciones deterministas y pruebas automatizadas."
  - "Los invariantes del dominio, los patrones de línea generados y el comportamiento del solver se validan mediante tests automatizados. Las afirmaciones sobre rendimiento y compatibilidad se publicarán únicamente tras mediciones repetibles."
  - "Este caso de estudio está en desarrollo. Los enlaces al repositorio y los recursos visuales se habilitarán después de verificar la visibilidad y revisar qué información puede divulgarse."
category: Mobile Engineering · Games
technologies: [Flutter, Dart, Flame, Riverpod, Drift]
status: in-development
visibility: private
featured: true
github: null
demo: null
showArchitecture: true
showScreenshots: true
showCodeSnippets: false
showMetrics: false
---

## Product direction

Whisker Island is a mobile puzzle experience inspired by nonogram mechanics. The engineering focus is an offline-first architecture suitable for resource-constrained devices.

## Technical approach

The project separates puzzle-domain rules from presentation and persistence. Flutter provides the application layer, Flame supports game rendering, and the domain is designed for deterministic validation and automated testing.

## Quality strategy

Domain invariants, generated line patterns and solver behavior are validated through automated tests. Performance and device compatibility claims will be published only after repeatable measurements.

## Disclosure

This case study is a work in progress. Repository links and visual assets will be enabled only after visibility and disclosure review.
