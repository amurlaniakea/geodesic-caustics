<!--
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
-->
# geodesic-caustics

[Español](#español) | [English](#english) | [Français](#français)

![geodesic-caustics: captura / screenshot / capture](docs/screenshot.png)

## Español

Laboratorio visual de flujo geodésico, cáusticas y geometría diferencial. Sin dependencias.

**Demo:** https://amurlaniakea.github.io/geodesic-caustics/

### Uso local

```bash
python3 -m http.server 8000
node --test tests/*.test.js
```

### Modelo

Geodésicas integradas con RK4 sobre un relieve gaussiano, una silla y un toro. Los puntos conjugados son los ceros del campo de Jacobi J″ + KJ = 0.

Límites: paso fijo 0,02; los puntos conjugados no son el lugar de corte; no clasifica singularidades A₂/A₃.

### Cómo citar

Ver CITATION.cff.

## English

Visual lab for geodesic flow, caustics and differential geometry. No dependencies.

**Demo:** https://amurlaniakea.github.io/geodesic-caustics/

### Run locally

```bash
python3 -m http.server 8000
node --test tests/*.test.js
```

### Model

Geodesics integrated with RK4 on a Gaussian bump, a saddle and a torus. Conjugate points are the zeros of the Jacobi field J″ + KJ = 0.

Limits: fixed step 0.02; conjugate points are not the cut locus; A₂/A₃ singularities are not classified.

### How to cite

See CITATION.cff.

## Français

Laboratoire visuel du flot géodésique, des caustiques et de la géométrie différentielle. Sans dépendances.

**Démo:** https://amurlaniakea.github.io/geodesic-caustics/

### Usage local

```bash
python3 -m http.server 8000
node --test tests/*.test.js
```

### Modèle

Géodésiques intégrées par RK4 sur un relief gaussien, une selle et un tore. Les points conjugués sont les zéros du champ de Jacobi J″ + KJ = 0.

Limites : pas fixe 0,02 ; les points conjugués ne sont pas le lieu de coupure ; pas de classification A₂/A₃.

### Comment citer

Voir CITATION.cff.

## Referencias / References

- V. I. Arnold, *Singularities of Caustics and Wave Fronts*, Kluwer, 1990. [DOI 10.1007/978-94-011-3330-2](<https://doi.org/10.1007/978-94-011-3330-2>)
- M. V. Berry, C. Upstill, “Catastrophe optics”, *Progress in Optics* 18, 257–346, 1980. [DOI 10.1016/S0079-6638(08)70215-4](<https://doi.org/10.1016/S0079-6638(08)70215-4>)
- J. Gravesen, S. Markvorsen, R. Sinclair, M. Tanaka, “The cut locus of a torus of revolution”, *Asian J. Math.* 9, 103–120, 2005. [Project Euclid](<https://projecteuclid.org/euclid.ajm/1118689228>)
- M. P. do Carmo, *Riemannian Geometry*, Birkhäuser, 1992.

---
«Tecnósfera al servicio de la Biósfera.» «La Paz Es El Camino.»

[MagoPredator SPAIN](https://dev.to/magopredator) · © 2026 Pedro Sordo Martínez · AGPL-3.0-or-later
