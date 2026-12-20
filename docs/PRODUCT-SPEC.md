# Product specification

## Product
A bilingual professional portfolio for Raul Ferrer, titled **Engineering, beyond code.**

## Audience
CTO/VP Engineering, Engineering Managers, technical recruiters, Staff Engineers and architecture leaders, particularly in HealthTech, EdTech and technology companies.

## Positioning
Software Architecture · Mobile Engineering · AI Systems · Harness Engineering · Technical Leadership.

## Experience principles
- Editorial, restrained, dark visual identity.
- Evidence-led case studies rather than unsupported claims.
- English at `/`; Spanish at `/es/`.
- Language switching preserves the equivalent page when available.
- Responsive from 360px and accessible by keyboard.
- Reduced-motion preferences are respected.

## Information architecture
- Home: `/`, `/es/`
- Work: `/work/`, `/es/proyectos/`
- About: `/about/`, `/es/sobre-mi/`
- Engineering: `/engineering/`, `/es/ingenieria/`
- Writing: `/writing/`, `/es/articulos/`

## Acceptance criteria
- Both language home pages render.
- Project cards are generated from validated content entries.
- Private repository URLs cannot be rendered as links.
- All pages have title, description and canonical metadata.
- Site builds with Astro checks passing.
- Deployment runs only from the main branch after quality gates.
