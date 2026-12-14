# Landings demo

Propuestas de diseño de sitios de una página para prospectos. Un proyecto Astro genera todas las demos.

- Cada demo queda en `https://javimata.github.io/landings-demo/<slug>/` (más adelante, `https://demos.javimata.com/<slug>/`).
- Todas las páginas llevan `noindex, nofollow`, y `robots.txt` bloquea a los buscadores.
- Cada demo trae una franja que dice que es una propuesta y no el sitio oficial.
- La portada no lista a los prospectos: cada demo se comparte con su propio link.

## Agregar un prospecto

1. Copia `src/negocios/rockys-house.ts` con el nombre del nuevo negocio, por ejemplo `src/negocios/huesitos.ts`.
2. Cambia `slug` (será la URL), `plantilla` y los datos. Marca con `ejemplo: true` lo que no esté confirmado.
3. Haz push a `main`. GitHub Actions publica en un par de minutos.

## Plantillas por giro

- `src/plantillas/Veterinaria.astro` (plantilla `veterinaria`). Ejemplo: `src/negocios/rockys-house.ts`.
- `src/plantillas/Taller.astro` (plantilla `taller`). Ejemplo: `src/negocios/automotriz-ruggero.ts`. Campos extra: `titular`, `calle`, `horasJs` (horario en minutos para el aviso de abierto/cerrado) y `proceso` (pasos de cómo trabajan).
- Para otro giro (dentista, por ejemplo): copia una plantilla, ajústala y regístrala en `src/pages/[slug].astro`.

## Local

`npm install`, `npm run dev`, `npm run build`.

## Dominio propio

`public/CNAME` ya dice `demos.javimata.com`. Para activarlo:

1. En el DNS de javimata.com agrega un registro CNAME: nombre `demos`, valor `javimata.github.io`.
2. En GitHub, Settings > Pages > Custom domain, escribe `demos.javimata.com` y activa Enforce HTTPS.
3. En `.github/workflows/deploy.yml` cambia `DEMOS_SITE` a `https://demos.javimata.com` y `DEMOS_BASE` a `/`.
